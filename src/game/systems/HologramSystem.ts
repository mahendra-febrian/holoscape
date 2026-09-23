/**
 * Hologram System
 * Manages the hologram mode transformation and energy mechanics
 */

import * as Phaser from "phaser";
import { GameConfig } from "../config/GameConfig";

export class HologramSystem {
  private sprite: Phaser.Physics.Arcade.Sprite;
  private isActive: boolean = false;
  private energy: number = GameConfig.HOLOGRAM.MAX_ENERGY;
  private cooldownTimer: number = 0;
  private isOnCooldown: boolean = false;

  // Visual effects
  private hologramTint: number = 0x00ffff; // Cyan color for hologram
  private alpha: number = 1.0;

  constructor(sprite: Phaser.Physics.Arcade.Sprite) {
    this.sprite = sprite;
    console.log("HologramSystem: Initialized");
  }

  /**
   * Update hologram system - call this every frame
   * @param delta Time since last update in milliseconds
   */
  update(delta: number): void {
    this.handleEnergyDrain(delta);
    this.handleCooldown(delta);
    this.updateVisuals();
  }

  /**
   * Toggle hologram mode
   */
  toggle(): void {
    if (this.isOnCooldown) {
      console.log("HologramSystem: Cannot toggle - on cooldown");
      return;
    }

    if (this.energy <= 0) {
      console.log("HologramSystem: Cannot activate - no energy");
      return;
    }

    this.isActive = !this.isActive;

    if (this.isActive) {
      this.activate();
    } else {
      this.deactivate();
    }
  }

  /**
   * Force activate hologram mode
   */
  activate(): void {
    if (this.isActive || this.isOnCooldown || this.energy <= 0) {
      return;
    }

    this.isActive = true;
    this.updatePhysicsForHologram();
    console.log("HologramSystem: Activated");
  }

  /**
   * Force deactivate hologram mode
   */
  deactivate(): void {
    if (!this.isActive) {
      return;
    }

    this.isActive = false;
    this.startCooldown();
    this.updatePhysicsForNormal();
    console.log("HologramSystem: Deactivated");
  }

  private handleEnergyDrain(delta: number): void {
    if (this.isActive) {
      // Drain energy while active
      const drainAmount =
        (GameConfig.HOLOGRAM.ENERGY_DRAIN_RATE * delta) / 1000;
      this.energy = Math.max(0, this.energy - drainAmount);

      // Auto-deactivate if energy runs out
      if (this.energy <= 0) {
        this.deactivate();
      }
    } else if (
      !this.isOnCooldown &&
      this.energy < GameConfig.HOLOGRAM.MAX_ENERGY
    ) {
      // Regenerate energy when not active and not on cooldown
      const regenAmount =
        (GameConfig.HOLOGRAM.ENERGY_REGEN_RATE * delta) / 1000;
      this.energy = Math.min(
        GameConfig.HOLOGRAM.MAX_ENERGY,
        this.energy + regenAmount,
      );
    }
  }

  private handleCooldown(delta: number): void {
    if (this.isOnCooldown) {
      this.cooldownTimer -= delta;
      if (this.cooldownTimer <= 0) {
        this.isOnCooldown = false;
        this.cooldownTimer = 0;
        console.log("HologramSystem: Cooldown ended");
      }
    }
  }

  private startCooldown(): void {
    this.isOnCooldown = true;
    this.cooldownTimer = GameConfig.HOLOGRAM.COOLDOWN;
  }

  private updatePhysicsForHologram(): void {
    const body = this.sprite.body!;

    // In hologram mode, disable collision with certain objects
    // This is a placeholder - actual implementation depends on collision groups
    body.enable = true; // Keep physics enabled for movement

    // Make sprite semi-transparent
    this.alpha = 0.5;
  }

  private updatePhysicsForNormal(): void {
    const body = this.sprite.body!;

    // Restore normal physics
    body.enable = true;

    // Restore full opacity
    this.alpha = 1.0;
  }

  private updateVisuals(): void {
    // Handle alpha changes (tint is handled in Player class for cyberpunk effects)
    this.sprite.setAlpha(this.alpha);
  }

  // Getters for state
  public getIsActive(): boolean {
    return this.isActive;
  }

  public getEnergy(): number {
    return this.energy;
  }

  public getEnergyPercentage(): number {
    return (this.energy / GameConfig.HOLOGRAM.MAX_ENERGY) * 100;
  }

  public getIsOnCooldown(): boolean {
    return this.isOnCooldown;
  }

  public getCooldownRemaining(): number {
    return this.cooldownTimer;
  }

  public getCooldownPercentage(): number {
    return (this.cooldownTimer / GameConfig.HOLOGRAM.COOLDOWN) * 100;
  }

  /**
   * Add energy (for power-ups or debugging)
   */
  addEnergy(amount: number): void {
    this.energy = Math.min(
      GameConfig.HOLOGRAM.MAX_ENERGY,
      this.energy + amount,
    );
  }

  /**
   * Reset the hologram system state
   */
  reset(): void {
    this.isActive = false;
    this.energy = GameConfig.HOLOGRAM.MAX_ENERGY;
    this.isOnCooldown = false;
    this.cooldownTimer = 0;
    this.updatePhysicsForNormal();
    console.log("HologramSystem: Reset");
  }
}
