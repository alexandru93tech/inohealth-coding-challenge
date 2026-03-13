import { calculateDistance, findNearestShops, formatOutput } from '../src/app';

describe('calculateDistance', () => {
  it('should return 0 for the same point', () => {
    expect(calculateDistance({ x: 1, y: 2 }, { x: 1, y: 2 })).toBe(0);
  });

  it('should calculate distance on a horizontal line', () => {
    expect(calculateDistance({ x: 0, y: 0 }, { x: 3, y: 0 })).toBe(3);
  });

  it('should calculate distance on a vertical line', () => {
    expect(calculateDistance({ x: 0, y: 0 }, { x: 0, y: 4 })).toBe(4);
  });

  it('should calculate diagonal distance correctly', () => {
    expect(calculateDistance({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
  });

  it('should handle negative coordinates', () => {
    expect(calculateDistance({ x: -1, y: -1 }, { x: 2, y: 3 })).toBe(5);
  });

  it('should handle decimal coordinates', () => {
    const distance = calculateDistance({ x: 47.6, y: -122.4 }, { x: 47.587, y: -122.337 });
    expect(distance).toBeCloseTo(0.0643, 4);
  });
});

describe('findNearestShops', () => {
  const mockShops = [
    { name: 'Far Shop', x: '100', y: '100' },
    { name: 'Close Shop', x: '1', y: '1' },
    { name: 'Medium Shop', x: '10', y: '10' },
    { name: 'Closest Shop', x: '0.5', y: '0.5' },
    { name: 'Very Far Shop', x: '200', y: '200' },
  ];

  it('should return exactly 3 shops', () => {
    const result = findNearestShops({ x: 0, y: 0 }, mockShops);
    expect(result).toHaveLength(3);
  });

  it('should return shops sorted by distance (closest first)', () => {
    const result = findNearestShops({ x: 0, y: 0 }, mockShops);
    expect(result[0].name).toBe('Closest Shop');
    expect(result[1].name).toBe('Close Shop');
    expect(result[2].name).toBe('Medium Shop');
  });

  it('should include distance in each result', () => {
    const result = findNearestShops({ x: 0, y: 0 }, mockShops);
    result.forEach((shop) => {
      expect(shop).toHaveProperty('name');
      expect(shop).toHaveProperty('distance');
      expect(typeof shop.distance).toBe('number');
    });
  });

  it('should parse string coordinates from the API', () => {
    const shops = [{ name: 'Shop A', x: '3', y: '4' }];
    const result = findNearestShops({ x: 0, y: 0 }, shops);
    expect(result[0].distance).toBe(5);
  });

  it('should handle fewer than 3 shops', () => {
    const shops = [{ name: 'Only Shop', x: '1', y: '1' }];
    const result = findNearestShops({ x: 0, y: 0 }, shops);
    expect(result).toHaveLength(1);
  });

  it('should handle an empty shop list', () => {
    const result = findNearestShops({ x: 0, y: 0 }, []);
    expect(result).toHaveLength(0);
  });
});

describe('formatOutput', () => {
  it('should format shops as "name, distance" with 4 decimal places', () => {
    const shops = [
      { name: 'Shop A', distance: 0.06434 },
      { name: 'Shop B', distance: 10.07925 },
    ];
    const output = formatOutput(shops);
    expect(output).toBe('Shop A, 0.0643\nShop B, 10.0793');
  });

  it('should pad short decimals to 4 places', () => {
    const shops = [{ name: 'Shop A', distance: 5 }];
    expect(formatOutput(shops)).toBe('Shop A, 5.0000');
  });

  it('should return empty string for empty array', () => {
    expect(formatOutput([])).toBe('');
  });
});
