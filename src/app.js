import { fetchCoffeeShops } from './apiClient.js';

const NEAREST_COUNT = 3;

/**
 * Calculates the Euclidean distance between two points on a flat plane.
 * @param {Object} pointA - { x, y }
 * @param {Object} pointB - { x, y }
 * @returns {Number}
 */
export function calculateDistance(pointA, pointB) {
  const dx = pointA.x - pointB.x;
  const dy = pointA.y - pointB.y;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Takes a user position and a list of coffee shops,
 * returns the three closest shops sorted by distance.
 * @param {Object} position - { x, y }
 * @param {Array} shops - list of shop objects from the API
 * @returns {Array<{ name: string, distance: number }>}
 */
export function findNearestShops(position, shops) {
  const shopsWithDistance = shops.map((shop) => ({
    name: shop.name,
    distance: calculateDistance(position, { x: parseFloat(shop.x), y: parseFloat(shop.y) }),
  }));

  shopsWithDistance.sort((a, b) => a.distance - b.distance);

  return shopsWithDistance.slice(0, NEAREST_COUNT);
}

/**
 * Formats the result list into the expected output string.
 * @param {Array<{ name: string, distance: number }>} shops
 * @returns {string}
 */
export function formatOutput(shops) {
  return shops
    .map((shop) => `${shop.name}, ${shop.distance.toFixed(4)}`)
    .join('\n');
}

/**
 * Main function: fetches shops from the API and returns the nearest three.
 * @param {Object} position - { x, y }
 * @returns {Promise<string>}
 */
export async function getNearestShops(position) {
  const shops = await fetchCoffeeShops();
  const nearest = findNearestShops(position, shops);
  return formatOutput(nearest);
}
