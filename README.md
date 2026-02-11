# Package Sorter

A robotic arm dispatch function for **Smarter Technology's** automation factory. Sorts packages into the correct stack based on their dimensions and mass.

## Sorting Rules

| Stack        | Condition                     |
|-------------|-------------------------------|
| `STANDARD`  | Neither bulky nor heavy        |
| `SPECIAL`   | Bulky **or** heavy (not both)  |
| `REJECTED`  | Both bulky **and** heavy       |

**Bulky** — volume ≥ 1,000,000 cm³ *or* any single dimension ≥ 150 cm  
**Heavy** — mass ≥ 20 kg

## Quick Start

```bash
# Install dependencies
npm install

# Run tests
npm test

# Run tests with coverage report
npm run test:coverage

# Build
npm run build
```

## Usage

```typescript
import { sort } from "./src/sort";

sort(50, 50, 50, 10);   // "STANDARD"
sort(200, 50, 50, 10);  // "SPECIAL"  — bulky (dimension ≥ 150)
sort(50, 50, 50, 25);   // "SPECIAL"  — heavy (mass ≥ 20)
sort(200, 50, 50, 25);  // "REJECTED" — both bulky and heavy
```

## API

### `sort(width, height, length, mass): string`

| Parameter | Type     | Unit        | Description           |
|-----------|----------|-------------|-----------------------|
| `width`   | `number` | centimeters | Package width (≥ 0)   |
| `height`  | `number` | centimeters | Package height (≥ 0)  |
| `length`  | `number` | centimeters | Package length (≥ 0)  |
| `mass`    | `number` | kilograms   | Package mass (≥ 0)    |

**Returns:** `"STANDARD"`, `"SPECIAL"`, or `"REJECTED"`

**Throws:** `Error` if any input is negative, `NaN`, or `Infinity`.

## Project Structure

```
package-sorter/
├── src/
│   ├── index.ts        # Public exports
│   └── sort.ts         # Core sorting logic
├── tests/
│   └── sort.test.ts    # Test suite
├── jest.config.js
├── tsconfig.json
└── package.json
```
