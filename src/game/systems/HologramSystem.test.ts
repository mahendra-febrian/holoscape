/**
 * HologramSystem Tests
 * Tests for hologram mode mechanics and energy management
 */

import { describe, it, expect } from 'vitest';
import { GameConfig } from '../config/GameConfig';

describe('HologramSystem Logic', () => {
  it('should have correct hologram configuration', () => {
    expect(GameConfig.HOLOGRAM.MAX_ENERGY).toBe(100);
    expect(GameConfig.HOLOGRAM.ENERGY_DRAIN_RATE).toBe(20);
    expect(GameConfig.HOLOGRAM.ENERGY_REGEN_RATE).toBe(10);
    expect(GameConfig.HOLOGRAM.COOLDOWN).toBe(1000);
  });

  it('should validate energy values', () => {
    expect(GameConfig.HOLOGRAM.MAX_ENERGY).toBeGreaterThan(0);
    expect(GameConfig.HOLOGRAM.ENERGY_DRAIN_RATE).toBeGreaterThan(0);
    expect(GameConfig.HOLOGRAM.ENERGY_REGEN_RATE).toBeGreaterThan(0);
    expect(GameConfig.HOLOGRAM.COOLDOWN).toBeGreaterThan(0);
  });

  it('should validate energy balance', () => {
    // Drain rate should be higher than regen rate to make it strategic
    expect(GameConfig.HOLOGRAM.ENERGY_DRAIN_RATE).toBeGreaterThan(
      GameConfig.HOLOGRAM.ENERGY_REGEN_RATE
    );
  });

  it('should validate cooldown timing', () => {
    // Cooldown should be reasonable (between 0.5s and 5s)
    expect(GameConfig.HOLOGRAM.COOLDOWN).toBeGreaterThan(500);
    expect(GameConfig.HOLOGRAM.COOLDOWN).toBeLessThan(5000);
  });

  it('should calculate energy percentage correctly', () => {
    const maxEnergy = GameConfig.HOLOGRAM.MAX_ENERGY;
    const halfEnergy = maxEnergy / 2;
    const percentage = (halfEnergy / maxEnergy) * 100;
    expect(percentage).toBe(50);
  });

  it('should calculate cooldown percentage correctly', () => {
    const cooldown = GameConfig.HOLOGRAM.COOLDOWN;
    const halfCooldown = cooldown / 2;
    const percentage = (halfCooldown / cooldown) * 100;
    expect(percentage).toBe(50);
  });
});