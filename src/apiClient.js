import axios from 'axios';

const BASE_URL = 'https://api-challenge.agilefreaks.com/v1';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { Accept: 'application/json' },
});

export async function getToken() {
  const response = await apiClient.post('/tokens');
  return response.data.token;
}

export async function getCoffeeShops(token) {
  const response = await apiClient.get('/coffee_shops', {
    params: { token },
  });

  return response.data;
}

export async function fetchCoffeeShops(maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const token = await getToken();
      const shops = await getCoffeeShops(token);
      return shops;
    } catch (error) {
      const status = error.response?.status;
      const isRetryable = !status || [503, 504].includes(status);

      if (isRetryable && attempt < maxRetries) {
        const delay = 1000 * 2 ** (attempt - 1);
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }

      if (error.response) {
        switch (status) {
          case 401:
            throw new Error('Unauthorized: invalid or expired token.');
          case 406:
            throw new Error('Not Acceptable: the server cannot produce a response in the requested format.');
          case 503:
            throw new Error('Service Unavailable: the API is temporarily down. Please try again later.');
          case 504:
            throw new Error('Gateway Timeout: the API did not respond in time. Please try again later.');
          default:
            throw new Error(`API error: received status ${status}.`);
        }
      }

      throw new Error(`Network error: ${error.message}`);
    }
  }
}
