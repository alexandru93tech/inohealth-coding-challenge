# Coffee Shop Finder

A command-line application that takes a user's coordinates and returns the three closest coffee shops from the Blue Bottle API.

## Problem Description

Given a user's location (x, y coordinates on a flat plane), the program fetches a list of coffee shops from an external API and returns the three nearest ones, sorted by distance (closest first). Distances are rounded to four decimal places.

### API

The coffee shop data is provided by the [Blue Bottle API](https://api-challenge.agilefreaks.com/swagger/index.html?url=/v1/docs.json#/):

- `POST /v1/tokens` — returns an access token
- `GET /v1/coffee_shops?token=<token>` — returns the list of coffee shops (requires a valid token)

The API may fail occasionally; the program handles different response codes (401, 406, 503, 504).

### Input

```
yarn start <user x coordinate> <user y coordinate>
```

### Output

A newline-separated list of the three closest coffee shops with their distances:

```
Starbucks Seattle2, 0.0645
Starbucks Seattle, 0.0861
Starbucks SF, 10.0793
```

## Setup

```
yarn install
```

## Commands

```
yarn run start  # Run the main script
         dev    # Start development mode 
         test   # Test the code
````
## Tools

- Write modern JS with [babel/preset-env](https://www.npmjs.com/package/@babel/preset-env)
- Test your code with [jest](https://www.npmjs.com/package/jest)

---

Good luck!
