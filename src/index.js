import { getNearestShops } from './app.js';

async function main() {
  const [xArg, yArg] = process.argv.slice(2);

  if (xArg === undefined || yArg === undefined) {
    console.error('Usage: yarn start <user x coordinate> <user y coordinate>');
    process.exit(1);
  }

  const x = parseFloat(xArg);
  const y = parseFloat(yArg);

  if (isNaN(x) || isNaN(y)) {
    console.error('Error: coordinates must be valid numbers.');
    process.exit(1);
  }

  try {
    const result = await getNearestShops({ x, y });
    console.log(result);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

main();
