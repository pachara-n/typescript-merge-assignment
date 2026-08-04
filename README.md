# TypeScript Merge Assignment

Merges three pre-sorted integer arrays into one array sorted in ascending order without using any sort function.

## Setup

```bash
npm install
```

## Run tests

The unit tests execute the `merge` function and verify its output.

```bash
npm test
```

## Type checking

```bash
npm run typecheck
```

## Approach

The function reads `collection1` from the end and reads `collection2` and `collection3` from the beginning. It compares the current values and appends the smallest one to the result.