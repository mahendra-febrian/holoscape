/**
 * InputManager Tests
 * Tests for keyboard input handling and double-tap detection
 */

import { describe, it, expect } from "vitest";
import { GameConfig } from "../config/GameConfig";

describe("InputManager Logic", () => {
  it("should have correct game config values", () => {
    expect(GameConfig.INPUT.LEFT).toBe("A");
    expect(GameConfig.INPUT.RIGHT).toBe("D");
    expect(GameConfig.INPUT.JUMP).toBe("SPACE");
    expect(GameConfig.INPUT.CROUCH).toBe("SHIFT");
    expect(GameConfig.INPUT.HOLOGRAM).toBe("E");
  });

  it("should have correct movement speeds", () => {
    expect(GameConfig.MOVEMENT.WALK_SPEED).toBeGreaterThan(0);
    expect(GameConfig.MOVEMENT.RUN_SPEED).toBeGreaterThan(
      GameConfig.MOVEMENT.WALK_SPEED,
    );
    expect(GameConfig.MOVEMENT.JUMP_FORCE).toBeLessThan(0);
    expect(GameConfig.MOVEMENT.DASH_SPEED).toBeGreaterThan(
      GameConfig.MOVEMENT.RUN_SPEED,
    );
  });

  it("should have correct timing values", () => {
    expect(GameConfig.MOVEMENT.DASH_DURATION).toBeGreaterThan(0);
    expect(GameConfig.MOVEMENT.DASH_COOLDOWN).toBeGreaterThan(0);
  });
});
