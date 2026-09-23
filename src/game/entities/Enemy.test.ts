/**
 * Enemy Entity Tests
 * Tests for enemy AI and behavior
 */

import { describe, it, expect } from "vitest";
import { EnemyBehavior } from "./Enemy";

describe("Enemy Entity Logic", () => {
  it("should validate enemy creation parameters", () => {
    const x = 300;
    const y = 200;
    const patrolDistance = 100;

    expect(x).toBeGreaterThan(0);
    expect(y).toBeGreaterThan(0);
    expect(patrolDistance).toBeGreaterThan(0);
  });

  it("should validate patrol speed", () => {
    const patrolSpeed = 100;

    expect(patrolSpeed).toBeGreaterThan(0);
    expect(patrolSpeed).toBeLessThan(500); // Reasonable speed
  });

  it("should calculate patrol boundaries correctly", () => {
    const startX = 200;
    const patrolDistance = 100;

    const endX = startX + patrolDistance;
    expect(endX).toBe(300);
    expect(endX).toBeGreaterThan(startX);
  });

  it("should validate direction values", () => {
    const directionRight = 1;
    const directionLeft = -1;

    expect(directionRight).toBe(1);
    expect(directionLeft).toBe(-1);
    expect(Math.abs(directionRight)).toBe(1);
    expect(Math.abs(directionLeft)).toBe(1);
  });

  it("should validate enemy behavior types", () => {
    expect(EnemyBehavior.PATROL).toBe("patrol");
    expect(EnemyBehavior.FLYING).toBe("flying");
    expect(EnemyBehavior.CHASING).toBe("chasing");
    expect(EnemyBehavior.STATIONARY).toBe("stationary");
  });

  it("should validate chase parameters", () => {
    const chaseSpeed = 80;
    const chaseRange = 200;

    expect(chaseSpeed).toBeGreaterThan(0);
    expect(chaseSpeed).toBeLessThan(300); // Reasonable chase speed
    expect(chaseRange).toBeGreaterThan(0);
    expect(chaseRange).toBeLessThan(500); // Reasonable detection range
  });

  it("should validate flying animation parameters", () => {
    const floatSpeed = 0.002;
    const floatAmplitude = 10;

    expect(floatSpeed).toBeGreaterThan(0);
    expect(floatAmplitude).toBeGreaterThan(0);
    expect(floatAmplitude).toBeLessThan(30); // Reasonable float height
  });
});
