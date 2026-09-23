/**
 * Coin Entity
 * Collectible items that increase player score
 * Note: This is a utility class for coin management, actual coins are created as physics sprites
 */

import * as Phaser from "phaser";

export class Coin {
  /**
   * Create a coin sprite with proper setup
   * @param scene The scene to create the coin in
   * @param x X position
   * @param y Y position
   * @param texture Texture key (default: 'coin')
   * @returns Configured coin sprite
   */
  static create(
    scene: Phaser.Scene,
    x: number,
    y: number,
    texture: string = "coin",
  ): Phaser.Physics.Arcade.Sprite {
    const coin = scene.physics.add.sprite(x, y, texture);
    coin.setOrigin(0.5, 0.5);
    coin.setDepth(8);
    coin.setScale(0.3); // Scale down coins to appropriate size
    coin.setData("collected", false);
    coin.body!.enable = true;

    console.log("Coin: Created at position", x, y);
    return coin;
  }

  /**
   * Update coin animation - call this every frame
   * @param coin The coin sprite to animate
   * @param time Current time
   */
  static updateAnimation(
    coin: Phaser.Physics.Arcade.Sprite,
    time: number,
  ): void {
    if (!coin.active || coin.getData("collected")) {
      return;
    }

    // Floating animation
    const floatOffset = Math.sin(time * 0.003) * 5;
    coin.y = coin.y - floatOffset + 5;

    // Subtle scaling animation (on top of base scale of 0.3)
    const scalePulse = 0.3 + Math.sin(time * 0.005) * 0.05;
    coin.setScale(scalePulse);
  }

  /**
   * Collect the coin
   * @param coin The coin sprite to collect
   */
  static collect(coin: Phaser.Physics.Arcade.Sprite): void {
    if (coin.getData("collected")) {
      return;
    }

    coin.setData("collected", true);
    coin.disableBody(true, true); // Hide and disable

    console.log("Coin: Collected");
  }

  /**
   * Check if coin has been collected
   * @param coin The coin sprite to check
   */
  static isCollected(coin: Phaser.Physics.Arcade.Sprite): boolean {
    return coin.getData("collected");
  }
}
