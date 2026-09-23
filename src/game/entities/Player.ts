/**
 * Player Entity
 * Main player character that combines input handling and movement systems
 */

import * as Phaser from "phaser";
import { InputManager } from "../systems/InputManager";
import { MovementSystem } from "../systems/MovementSystem";
import { HologramSystem } from "../systems/HologramSystem";
import { ParticleSystem } from "../components/ParticleSystem";

export class Player extends Phaser.Physics.Arcade.Sprite {
  private inputManager: InputManager;
  private movementSystem: MovementSystem;
  private hologramSystem: HologramSystem;
  private particleSystem: ParticleSystem;
  private wasHologramActive: boolean = false;
  private wasGrounded: boolean = false;
  private wasDashing: boolean = false;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    particleSystem?: ParticleSystem,
  ) {
    super(scene, x, y, "player_idle");

    this.particleSystem = particleSystem || new ParticleSystem(scene);

    // Add to scene and enable physics
    scene.add.existing(this);
    scene.physics.add.existing(this);

    // Initialize systems
    this.inputManager = new InputManager(scene);
    this.movementSystem = new MovementSystem(this, this.inputManager);
    this.hologramSystem = new HologramSystem(this);

    // Set up initial appearance
    this.setOrigin(0.5, 1);
    this.setDepth(10);
    this.setScale(0.5);

    // Set up animations
    this.setupAnimations();

    console.log("Player: Created at position", x, y);
  }

  /**
   * Set up player animations
   */
  private setupAnimations(): void {
    // Create idle animation (single frame for now, can be expanded)
    if (!this.scene.anims.exists("player_idle")) {
      this.scene.anims.create({
        key: "player_idle",
        frames: [{ key: "player_idle", frame: 0 }],
        frameRate: 10,
        repeat: -1,
      });
    }

    // Create run animation
    if (!this.scene.anims.exists("player_run")) {
      this.scene.anims.create({
        key: "player_run",
        frames: [
          { key: "player_run1", frame: 0 },
          { key: "player_run2", frame: 0 },
        ],
        frameRate: 12,
        repeat: -1,
      });
    }

    // Create climb animation
    if (!this.scene.anims.exists("player_climb")) {
      this.scene.anims.create({
        key: "player_climb",
        frames: [
          { key: "player_climb1", frame: 0 },
          { key: "player_climb2", frame: 0 },
          { key: "player_climb3", frame: 0 },
          { key: "player_climb4", frame: 0 },
        ],
        frameRate: 10,
        repeat: -1,
      });
    }

    // Create jump animation (single frame)
    if (!this.scene.anims.exists("player_jump")) {
      this.scene.anims.create({
        key: "player_jump",
        frames: [{ key: "player_idle", frame: 0 }],
        frameRate: 10,
        repeat: 0,
      });
    }

    // Create crouch animation (single frame)
    if (!this.scene.anims.exists("player_crouch")) {
      this.scene.anims.create({
        key: "player_crouch",
        frames: [{ key: "player_idle", frame: 0 }],
        frameRate: 10,
        repeat: 0,
      });
    }

    // Start with idle animation
    this.play("player_idle");
  }

  /**
   * Update player - call this every frame
   * @param _time Current time (unused, kept for Phaser compatibility)
   * @param delta Time since last update in milliseconds
   */
  update(_time: number, delta: number): void {
    // Update movement system
    this.movementSystem.update(delta);

    // Update hologram system
    this.hologramSystem.update(delta);

    // Handle hologram input
    if (this.inputManager.isHologram()) {
      this.hologramSystem.toggle();
    }

    // Trigger particle effects based on state changes
    this.handleParticleEffects();

    // Update animations based on state
    this.updateAnimations();
  }

  private handleParticleEffects(): void {
    const isHologramActive = this.hologramSystem.getIsActive();
    const isGrounded = this.movementSystem.getIsGrounded();
    const isDashing = this.movementSystem.getIsDashing();
    const velocityX = this.body!.velocity.x;

    // Hologram activation effect
    if (isHologramActive && !this.wasHologramActive) {
      this.particleSystem.createHologramActivationParticles(this.x, this.y);
    }
    this.wasHologramActive = isHologramActive;

    // Landing effect
    if (isGrounded && !this.wasGrounded) {
      this.particleSystem.createLandingParticles(this.x, this.y);
    }
    this.wasGrounded = isGrounded;

    // Dash trail effect
    if (isDashing && !this.wasDashing) {
      const direction = velocityX >= 0 ? 1 : -1;
      this.particleSystem.createDashTrail(this.x, this.y, direction);
    }
    this.wasDashing = isDashing;
  }

  private updateAnimations(): void {
    const isGrounded = this.movementSystem.getIsGrounded();
    const isCrouching = this.movementSystem.getIsCrouching();
    const velocityX = this.body!.velocity.x;
    const isHologramActive = this.hologramSystem.getIsActive();

    // Determine appropriate animation
    let targetAnim = "player_idle";

    if (isCrouching && isGrounded) {
      targetAnim = "player_crouch";
    } else if (!isGrounded) {
      targetAnim = "player_jump";
    } else if (Math.abs(velocityX) > 10) {
      targetAnim = "player_run";
    } else {
      targetAnim = "player_idle";
    }

    // Only update animation if it's different from current
    if (this.anims.getName() !== targetAnim) {
      this.play(targetAnim, true);
    }

    // Flip sprite based on movement direction
    if (velocityX > 10) {
      this.setFlipX(false);
    } else if (velocityX < -10) {
      this.setFlipX(true);
    }

    // Add neon glow effect during hologram mode (cyberpunk aesthetic)
    if (isHologramActive) {
      this.setTint(0x00ffff); // Cyan tint for hologram mode
    } else {
      this.clearTint();
    }
  }

  /**
   * Get the input manager for external access if needed
   */
  getInputManager(): InputManager {
    return this.inputManager;
  }

  /**
   * Get the movement system for external access if needed
   */
  getMovementSystem(): MovementSystem {
    return this.movementSystem;
  }

  /**
   * Check if player is on the ground
   */
  isGrounded(): boolean {
    return this.movementSystem.getIsGrounded();
  }

  /**
   * Check if player is crouching
   */
  isCrouching(): boolean {
    return this.movementSystem.getIsCrouching();
  }

  /**
   * Check if player is dashing
   */
  isDashing(): boolean {
    return this.movementSystem.getIsDashing();
  }

  /**
   * Get hologram system
   */
  getHologramSystem(): HologramSystem {
    return this.hologramSystem;
  }

  /**
   * Check if player is in hologram mode
   */
  isHologramActive(): boolean {
    return this.hologramSystem.getIsActive();
  }

  /**
   * Reset player state
   */
  reset(): void {
    this.movementSystem.reset();
    this.hologramSystem.reset();
    this.setPosition(this.x, this.y);
    this.setVelocity(0, 0);
    console.log("Player: Reset state");
  }

  /**
   * Clean up when player is destroyed
   */
  destroy(): void {
    if (this.inputManager) {
      this.inputManager.destroy();
    }
    super.destroy();
  }
}
