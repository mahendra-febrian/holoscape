/**
 * Particle System
 * Manages visual effects and particle animations for game events
 */

import * as Phaser from "phaser";
import { GameConfig, CyberpunkColors } from "../config/GameConfig";

export class ParticleSystem {
  private scene: Phaser.Scene;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    console.log("ParticleSystem: Initialized");
  }

  /**
   * Create coin collection particles
   * @param x X position for particle origin
   * @param y Y position for particle origin
   */
  createCoinCollectionParticles(x: number, y: number): void {
    const particles = this.scene.add.particles(x, y, "coin", {
      speed: { min: 50, max: 150 },
      angle: { min: 0, max: 360 },
      scale: { start: 1, end: 0 },
      alpha: { start: 1, end: 0 },
      lifespan: 600,
      quantity: 10,
      blendMode: Phaser.BlendModes.ADD,
      emitting: false, // Don't emit continuously
    });

    // Emit particles once then stop
    particles.emitParticle(10);

    // Auto-destroy after particles finish
    this.scene.time.delayedCall(600, () => {
      try {
        if (particles) {
          particles.destroy();
        }
      } catch (e) {
        // Particle might already be destroyed
      }
    });

    console.log("ParticleSystem: Created coin collection particles");
  }

  /**
   * Create hologram activation particles
   * @param x X position for particle origin
   * @param y Y position for particle origin
   */
  createHologramActivationParticles(x: number, y: number): void {
    const particles = this.scene.add.particles(x, y, "player", {
      speed: { min: 30, max: 80 },
      angle: { min: 0, max: 360 },
      scale: { start: 0.5, end: 1.5 },
      alpha: { start: 0.8, end: 0 },
      lifespan: 400,
      quantity: 15,
      tint: CyberpunkColors.PRIMARY_CYAN,
      blendMode: Phaser.BlendModes.ADD,
      emitting: false,
    });

    // Emit particles once then stop
    particles.emitParticle(15);

    // Auto-destroy after particles finish
    this.scene.time.delayedCall(400, () => {
      try {
        if (particles) {
          particles.destroy();
        }
      } catch (e) {
        // Particle might already be destroyed
      }
    });

    console.log("ParticleSystem: Created hologram activation particles");
  }

  /**
   * Create landing particles
   * @param x X position for particle origin
   * @param y Y position for particle origin
   */
  createLandingParticles(x: number, y: number): void {
    const particles = this.scene.add.particles(x, y, "player", {
      speed: { min: 20, max: 60 },
      angle: { min: 180, max: 360 }, // Upward arc
      scale: { start: 0.3, end: 0.8 },
      alpha: { start: 0.6, end: 0 },
      lifespan: 300,
      quantity: 8,
      gravityY: 100,
      blendMode: Phaser.BlendModes.NORMAL,
      emitting: false,
    });

    // Emit particles once then stop
    particles.emitParticle(8);

    // Auto-destroy after particles finish
    this.scene.time.delayedCall(300, () => {
      try {
        if (particles) {
          particles.destroy();
        }
      } catch (e) {
        // Particle might already be destroyed
      }
    });

    console.log("ParticleSystem: Created landing particles");
  }

  /**
   * Create dash trail effect
   * @param x X position for particle origin
   * @param y Y position for particle origin
   * @param direction Direction of dash (1 for right, -1 for left)
   */
  createDashTrail(x: number, y: number, direction: number): void {
    const particles = this.scene.add.particles(x, y, "player", {
      speed: { min: 100, max: 200 },
      angle: direction === 1 ? 0 : 180, // Direction based on dash
      scale: { start: 0.8, end: 0.2 },
      alpha: { start: 0.5, end: 0 },
      lifespan: 200,
      frequency: 50,
      quantity: 3,
      tint: CyberpunkColors.SECONDARY_MAGENTA,
      blendMode: Phaser.BlendModes.ADD,
      emitting: false,
    });

    // Emit particles in a burst for dash effect
    particles.emitParticle(3);

    // Auto-destroy after particles finish
    this.scene.time.delayedCall(200, () => {
      try {
        if (particles) {
          particles.destroy();
        }
      } catch (e) {
        // Particle might already be destroyed
      }
    });

    console.log("ParticleSystem: Created dash trail effect");
  }

  /**
   * Create victory celebration particles
   */
  createVictoryParticles(): void {
    const centerX = this.scene.scale.width / 2;
    const centerY = this.scene.scale.height / 2;

    // Create multiple particle emitters for celebration
    const colors = [
      CyberpunkColors.HIGHLIGHT_PINK,
      CyberpunkColors.ENERGY_GREEN,
      CyberpunkColors.ACCENT_PURPLE,
      CyberpunkColors.PRIMARY_CYAN,
      CyberpunkColors.SECONDARY_MAGENTA,
      CyberpunkColors.NEON_BLUE,
    ];

    colors.forEach((color, index) => {
      const particles = this.scene.add.particles(centerX, centerY, "coin", {
        speed: { min: 100, max: 300 },
        angle: { min: index * 60, max: index * 60 + 60 },
        scale: { start: 1, end: 0.3 },
        alpha: { start: 1, end: 0 },
        lifespan: 2000,
        quantity: 20,
        tint: color,
        blendMode: Phaser.BlendModes.ADD,
        gravityY: 200,
        emitting: false,
      });

      // Emit particles in a burst
      particles.emitParticle(20);

      // Auto-destroy after particles finish
      this.scene.time.delayedCall(2000, () => {
        try {
          if (particles) {
            particles.destroy();
          }
        } catch (e) {
          // Particle might already be destroyed
        }
      });
    });

    console.log("ParticleSystem: Created victory celebration particles");
  }

  /**
   * Create floating neon dust ambient effect
   * Continuous ambient particles that float across the screen
   */
  createAmbientNeonDust(): Phaser.GameObjects.Particles.ParticleEmitter {
    const centerX = this.scene.scale.width / 2;
    const centerY = this.scene.scale.height / 2;

    const particles = this.scene.add.particles(centerX, centerY, "player", {
      speed: { min: 10, max: 30 },
      angle: { min: 0, max: 360 },
      scale: { start: 0.1, end: 0.3 },
      alpha: { start: 0.3, end: 0 },
      lifespan: 4000,
      frequency: GameConfig.VISUAL_EFFECTS.AMBIENT_PARTICLES.WIND_FREQUENCY,
      quantity: GameConfig.VISUAL_EFFECTS.AMBIENT_PARTICLES.DUST_DENSITY,
      tint: [CyberpunkColors.PRIMARY_CYAN, CyberpunkColors.SECONDARY_MAGENTA],
      blendMode: Phaser.BlendModes.ADD,
      emitting: true,
      emitZone: {
        type: "random",
        source: new Phaser.Geom.Rectangle(
          0,
          0,
          this.scene.scale.width,
          this.scene.scale.height,
        ),
      },
    });

    console.log("ParticleSystem: Created ambient neon dust");
    return particles;
  }

  /**
   * Create hologram sparkles around player
   * Subtle sparkles that appear when player is in hologram mode
   */
  createHologramSparkles(
    playerX: number,
    playerY: number,
  ): Phaser.GameObjects.Particles.ParticleEmitter {
    const particles = this.scene.add.particles(playerX, playerY, "player", {
      speed: { min: 20, max: 50 },
      angle: { min: 0, max: 360 },
      scale: { start: 0.2, end: 0.5 },
      alpha: { start: 0.8, end: 0 },
      lifespan: 800,
      frequency: GameConfig.VISUAL_EFFECTS.AMBIENT_PARTICLES.SPARKLE_FREQUENCY,
      quantity: 1,
      tint: [CyberpunkColors.PRIMARY_CYAN, CyberpunkColors.ACCENT_PURPLE],
      blendMode: Phaser.BlendModes.ADD,
      emitting: true,
    });

    console.log("ParticleSystem: Created hologram sparkles");
    return particles;
  }

  /**
   * Create environmental wind trails
   * Neon wind effects in background layers
   */
  createWindTrails(): Phaser.GameObjects.Particles.ParticleEmitter {
    const particles = this.scene.add.particles(
      0,
      this.scene.scale.height / 2,
      "player",
      {
        speed: { min: 80, max: 120 },
        angle: 0, // Horizontal movement
        scale: { start: 0.1, end: 0.4 },
        alpha: { start: 0.2, end: 0 },
        lifespan: 3000,
        frequency: GameConfig.VISUAL_EFFECTS.AMBIENT_PARTICLES.WIND_FREQUENCY,
        quantity: 1,
        tint: CyberpunkColors.NEON_BLUE,
        blendMode: Phaser.BlendModes.ADD,
        emitting: true,
        emitZone: {
          type: "random",
          source: new Phaser.Geom.Rectangle(0, 0, 50, this.scene.scale.height),
        },
      },
    );

    console.log("ParticleSystem: Created wind trails");
    return particles;
  }

  /**
   * Create ambient lighting pulse effect
   * Subtle color shifts in background elements
   */
  createAmbientLightingPulse(): void {
    // This will be handled as a tween effect in the Game scene
    // Just log the concept for now
    console.log(
      "ParticleSystem: Ambient lighting pulse effect concept created",
    );
  }

  /**
   * Destroy the particle system
   */
  destroy(): void {
    console.log("ParticleSystem: Destroyed");
  }
}
