import axios from 'axios';
import { getToken, getCoffeeShops, fetchCoffeeShops } from '../src/apiClient';

jest.mock('axios', () => {
  const mockInstance = {
    post: jest.fn(),
    get: jest.fn(),
  };
  return {
    create: jest.fn(() => mockInstance),
    __mockInstance: mockInstance,
  };
});

const mockClient = axios.__mockInstance;

beforeEach(() => {
  jest.clearAllMocks();
});

describe('getToken', () => {
  it('should return a token from the API', async () => {
    mockClient.post.mockResolvedValue({ data: { token: 'abc123' } });

    const token = await getToken();

    expect(token).toBe('abc123');
    expect(mockClient.post).toHaveBeenCalledWith('/tokens');
  });
});

describe('getCoffeeShops', () => {
  it('should return shops list using the provided token', async () => {
    const shops = [{ name: 'Shop A', x: '1', y: '2' }];
    mockClient.get.mockResolvedValue({ data: shops });

    const result = await getCoffeeShops('abc123');

    expect(result).toEqual(shops);
    expect(mockClient.get).toHaveBeenCalledWith('/coffee_shops', {
      params: { token: 'abc123' },
    });
  });
});

describe('fetchCoffeeShops', () => {
  it('should get a token and then fetch shops', async () => {
    const shops = [{ name: 'Shop A', x: '1', y: '2' }];
    mockClient.post.mockResolvedValue({ data: { token: 'abc123' } });
    mockClient.get.mockResolvedValue({ data: shops });

    const result = await fetchCoffeeShops();

    expect(result).toEqual(shops);
  });

  it('should throw a descriptive error on 401', async () => {
    mockClient.post.mockRejectedValue({ response: { status: 401 } });
    await expect(fetchCoffeeShops()).rejects.toThrow('Unauthorized');
  });

  it('should throw a descriptive error on 406', async () => {
    mockClient.post.mockRejectedValue({ response: { status: 406 } });
    await expect(fetchCoffeeShops()).rejects.toThrow('Not Acceptable');
  });

  it('should throw a descriptive error on 503', async () => {
    mockClient.post.mockRejectedValue({ response: { status: 503 } });
    await expect(fetchCoffeeShops()).rejects.toThrow('Service Unavailable');
  });

  it('should throw a descriptive error on 504', async () => {
    mockClient.post.mockRejectedValue({ response: { status: 504 } });
    await expect(fetchCoffeeShops()).rejects.toThrow('Gateway Timeout');
  });

  it('should throw a network error when there is no response', async () => {
    mockClient.post.mockRejectedValue({ message: 'Network Error' });
    await expect(fetchCoffeeShops()).rejects.toThrow('Network error');
  });
});
