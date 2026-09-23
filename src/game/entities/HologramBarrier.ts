/**
 * Hologram Barrier
 * Obstacles that can only be passed through when in hologram mode
 */

import * as Phaser from "phaser";

export class HologramBarrier extends Phaser.Physics.Arcade.Sprite {
  private isPassable: boolean = false;
  private normalAlpha: number = 0.8;
  private hologramAlpha: number = 0.2;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    texture: string = "platform",
  ) {
    super(scene, x, y, texture);

    // Add to scene and enable physics
    scene.add.existing(this);
    scene.physics.add.existing(this, true); // Static body

    // Set up properties
    this.setOrigin(0.5, 1);
    this.setScale(0.5); // Scale down barriers to appropriate size
    this.setAlpha(this.normalAlpha);
    this.setTint(0xff00ff); // Purple tint for hologram barriers
    this.setDepth(5);

    console.log("HologramBarrier: Created at position", x, y);
  }

  /**
   * Update barrier state based on player hologram mode
   * @param playerIsHologram Whether the player is in hologram mode
   */
  updateBarrierState(playerIsHologram: boolean): void {
    const body = this.body!;

    if (playerIsHologram) {
      // Make barrier passable in hologram mode
      body.enable = false;
      this.setAlpha(this.hologramAlpha);
      this.isPassable = true;
    } else {
      // Make barrier solid in normal mode
      body.enable = true;
      this.setAlpha(this.normalAlpha);
      this.isPassable = false;
    }
  }

  /**
   * Check if barrier is currently passable
   */
  getIsPassable(): boolean {
    return this.isPassable;
  }

  /**
   * Set barrier size
   */
  setBarrierSize(width: number, height: number): void {
    this.setDisplaySize(width, height);
    this.body!.setSize(width, height);
    this.body!.updateFromGameObject();
  }
}
