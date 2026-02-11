import { sort, Stack } from "../src/sort";

describe("sort", () => {
  // ── STANDARD: not bulky, not heavy ──────────────────────────────────

  describe("STANDARD packages (not bulky, not heavy)", () => {
    it("handles a small, light package", () => {
      expect(sort(10, 10, 10, 5)).toBe(Stack.STANDARD);
    });

    it("handles a package just under all thresholds", () => {
      // Volume: 149 * 149 * 44 = 977,396 (< 1,000,000)
      // No dimension >= 150, mass < 20
      expect(sort(149, 149, 44, 19.99)).toBe(Stack.STANDARD);
    });

    it("handles zero-dimension package", () => {
      expect(sort(0, 0, 0, 0)).toBe(Stack.STANDARD);
    });

    it("handles a package with one zero dimension", () => {
      expect(sort(0, 100, 100, 10)).toBe(Stack.STANDARD);
    });
  });

  // ── SPECIAL: bulky only ─────────────────────────────────────────────

  describe("SPECIAL packages (bulky only)", () => {
    it("is bulky when volume equals exactly 1,000,000 cm³", () => {
      expect(sort(100, 100, 100, 10)).toBe(Stack.SPECIAL);
    });

    it("is bulky when volume exceeds 1,000,000 cm³", () => {
      expect(sort(200, 200, 200, 5)).toBe(Stack.SPECIAL);
    });

    it("is bulky when width is exactly 150 cm", () => {
      expect(sort(150, 1, 1, 1)).toBe(Stack.SPECIAL);
    });

    it("is bulky when height is exactly 150 cm", () => {
      expect(sort(1, 150, 1, 1)).toBe(Stack.SPECIAL);
    });

    it("is bulky when length is exactly 150 cm", () => {
      expect(sort(1, 1, 150, 1)).toBe(Stack.SPECIAL);
    });

    it("is bulky when a dimension exceeds 150 cm", () => {
      expect(sort(200, 10, 10, 5)).toBe(Stack.SPECIAL);
    });
  });

  // ── SPECIAL: heavy only ─────────────────────────────────────────────

  describe("SPECIAL packages (heavy only)", () => {
    it("is heavy when mass is exactly 20 kg", () => {
      expect(sort(10, 10, 10, 20)).toBe(Stack.SPECIAL);
    });

    it("is heavy when mass exceeds 20 kg", () => {
      expect(sort(10, 10, 10, 50)).toBe(Stack.SPECIAL);
    });
  });

  // ── REJECTED: both bulky and heavy ──────────────────────────────────

  describe("REJECTED packages (both bulky and heavy)", () => {
    it("rejects when volume >= 1,000,000 and mass >= 20", () => {
      expect(sort(100, 100, 100, 20)).toBe(Stack.REJECTED);
    });

    it("rejects when dimension >= 150 and mass >= 20", () => {
      expect(sort(150, 10, 10, 25)).toBe(Stack.REJECTED);
    });

    it("rejects when both volume and dimension thresholds met plus heavy", () => {
      expect(sort(200, 200, 200, 100)).toBe(Stack.REJECTED);
    });
  });

  // ── Edge cases & boundary values ────────────────────────────────────

  describe("boundary values", () => {
    it("volume just below 1,000,000 with no large dimension is STANDARD", () => {
      // 99 * 100 * 100 = 990,000
      expect(sort(99, 100, 100, 10)).toBe(Stack.STANDARD);
    });

    it("mass just below 20 kg is not heavy", () => {
      expect(sort(10, 10, 10, 19.999)).toBe(Stack.STANDARD);
    });

    it("dimension at 149 is not bulky", () => {
      expect(sort(149, 1, 1, 1)).toBe(Stack.STANDARD);
    });

    it("handles very large numbers", () => {
      expect(sort(1000, 1000, 1000, 1000)).toBe(Stack.REJECTED);
    });

    it("handles fractional dimensions", () => {
      expect(sort(0.5, 0.5, 0.5, 0.1)).toBe(Stack.STANDARD);
    });
  });

  // ── Input validation ────────────────────────────────────────────────

  describe("input validation", () => {
    it("throws for negative width", () => {
      expect(() => sort(-1, 10, 10, 10)).toThrow("width must be non-negative");
    });

    it("throws for negative height", () => {
      expect(() => sort(10, -1, 10, 10)).toThrow(
        "height must be non-negative",
      );
    });

    it("throws for negative length", () => {
      expect(() => sort(10, 10, -1, 10)).toThrow(
        "length must be non-negative",
      );
    });

    it("throws for negative mass", () => {
      expect(() => sort(10, 10, 10, -1)).toThrow("mass must be non-negative");
    });

    it("throws for NaN input", () => {
      expect(() => sort(NaN, 10, 10, 10)).toThrow("width must be a finite");
    });

    it("throws for Infinity input", () => {
      expect(() => sort(10, Infinity, 10, 10)).toThrow(
        "height must be a finite",
      );
    });
  });
});
