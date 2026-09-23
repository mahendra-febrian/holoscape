/**
 * Pause Scene Tests
 * Tests for pause menu functionality
 */

import { describe, it, expect, beforeEach } from "vitest";
import { Pause } from "./Pause";

describe("Pause", () => {
  let pauseScene: Pause;

  beforeEach(() => {
    pauseScene = new Pause();
  });

  it("should create scene without errors", () => {
    expect(pauseScene).toBeDefined();
  });

  it("should have correct constructor", () => {
    expect(() => {
      new Pause();
    }).not.toThrow();
  });
});
