/**
 * Stack destinations for the robotic arm dispatcher.
 */
export enum Stack {
  STANDARD = "STANDARD",
  SPECIAL = "SPECIAL",
  REJECTED = "REJECTED",
}

/**
 * Volume threshold in cm³. Packages with volume >= this value are bulky.
 */
const VOLUME_THRESHOLD_CM3 = 1_000_000;

/**
 * Dimension threshold in cm. Packages with any single dimension >= this value are bulky.
 */
const DIMENSION_THRESHOLD_CM = 150;

/**
 * Mass threshold in kg. Packages with mass >= this value are heavy.
 */
const MASS_THRESHOLD_KG = 20;

/**
 * Determines whether a package is bulky based on its dimensions.
 *
 * A package is bulky if:
 * - Its volume (width × height × length) is >= 1,000,000 cm³, OR
 * - Any single dimension is >= 150 cm.
 */
function isBulky(width: number, height: number, length: number): boolean {
  const volume = width * height * length;
  return (
    volume >= VOLUME_THRESHOLD_CM3 ||
    width >= DIMENSION_THRESHOLD_CM ||
    height >= DIMENSION_THRESHOLD_CM ||
    length >= DIMENSION_THRESHOLD_CM
  );
}

/**
 * Determines whether a package is heavy based on its mass.
 *
 * A package is heavy if its mass is >= 20 kg.
 */
function isHeavy(mass: number): boolean {
  return mass >= MASS_THRESHOLD_KG;
}

/**
 * Validates that a numeric input is a finite, non-negative number.
 */
function validateDimension(value: number, name: string): void {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`${name} must be a finite number, received: ${value}`);
  }
  if (value < 0) {
    throw new Error(`${name} must be non-negative, received: ${value}`);
  }
}

/**
 * Dispatches a package to the correct stack based on its dimensions and mass.
 *
 * @param width  - Package width in centimeters (must be >= 0).
 * @param height - Package height in centimeters (must be >= 0).
 * @param length - Package length in centimeters (must be >= 0).
 * @param mass   - Package mass in kilograms (must be >= 0).
 * @returns The name of the destination stack: "STANDARD", "SPECIAL", or "REJECTED".
 *
 * @example
 * sort(50, 50, 50, 10);  // "STANDARD"
 * sort(200, 50, 50, 10); // "SPECIAL"  (bulky — dimension >= 150)
 * sort(50, 50, 50, 25);  // "SPECIAL"  (heavy — mass >= 20)
 * sort(200, 50, 50, 25); // "REJECTED" (both bulky and heavy)
 */
export function sort(
  width: number,
  height: number,
  length: number,
  mass: number,
): string {
  validateDimension(width, "width");
  validateDimension(height, "height");
  validateDimension(length, "length");
  validateDimension(mass, "mass");

  const bulky = isBulky(width, height, length);
  const heavy = isHeavy(mass);

  if (bulky && heavy) return Stack.REJECTED;
  if (bulky || heavy) return Stack.SPECIAL;
  return Stack.STANDARD;
}
