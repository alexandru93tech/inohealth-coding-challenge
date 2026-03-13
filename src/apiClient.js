import axios from 'axios';

const BASE_URL = 'https://api-challenge.agilefreaks.com/v1';

export async function getToken() {
  const response = await axios.post(`${BASE_URL}/tokens`);
  return response.data.token;
}

export async function getCoffeeShops(token) {
  const response = await axios.get(`${BASE_URL}/coffee_shops`, {
    params: { token },
  });

  return response.data;
}

export async function fetchCoffeeShops() {
  try {
    const token = await getToken();
    const shops = await getCoffeeShops(token);
    return shops;
  } catch (error) {
    if (error.response) {
      const { status } = error.response;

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
