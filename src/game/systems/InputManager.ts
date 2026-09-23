/**
 * Input Manager
 * Handles keyboard input for the game including movement, jumping, crouching, and special abilities
 */

import * as Phaser from "phaser";
import { GameConfig } from "../config/GameConfig";

export class InputManager {
  private scene: Phaser.Scene;
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys: Record<string, Phaser.Input.Keyboard.Key>;

  // Double tap detection
  private lastTapTime: Record<string, number> = {};
  private readonly DOUBLE_TAP_THRESHOLD = 300; // milliseconds

  // Double jump tracking
  private jumpCount: number = 0;
  private readonly MAX_JUMPS = 2;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.cursors = scene.input.keyboard!.createCursorKeys();
    this.keys = {};
    this.setupKeys();
  }

  private setupKeys(): void {
    const keyboard = this.scene.input.keyboard!;

    // Movement keys
    this.keys[GameConfig.INPUT.LEFT] = keyboard.addKey(GameConfig.INPUT.LEFT);
    this.keys[GameConfig.INPUT.RIGHT] = keyboard.addKey(GameConfig.INPUT.RIGHT);

    // Jump keys
    this.keys[GameConfig.INPUT.JUMP] = keyboard.addKey(GameConfig.INPUT.JUMP);
    this.keys[GameConfig.INPUT.JUMP_ALT] = keyboard.addKey(
      GameConfig.INPUT.JUMP_ALT,
    );

    // Crouch keys
    this.keys[GameConfig.INPUT.CROUCH] = keyboard.addKey(
      GameConfig.INPUT.CROUCH,
    );
    this.keys[GameConfig.INPUT.CROUCH_ALT] = keyboard.addKey(
      GameConfig.INPUT.CROUCH_ALT,
    );

    // Hologram key
    this.keys[GameConfig.INPUT.HOLOGRAM] = keyboard.addKey(
      GameConfig.INPUT.HOLOGRAM,
    );
  }

  /**
   * Check if left movement is pressed
   */
  isLeft(): boolean {
    return this.keys[GameConfig.INPUT.LEFT].isDown || this.cursors.left.isDown;
  }

  /**
   * Check if right movement is pressed
   */
  isRight(): boolean {
    return (
      this.keys[GameConfig.INPUT.RIGHT].isDown || this.cursors.right.isDown
    );
  }

  /**
   * Check if jump is pressed
   */
  isJump(): boolean {
    return (
      this.keys[GameConfig.INPUT.JUMP].isDown ||
      this.keys[GameConfig.INPUT.JUMP_ALT].isDown ||
      this.cursors.up.isDown ||
      this.cursors.space.isDown
    );
  }

  /**
   * Check if jump was just pressed this frame
   */
  isJumpJustDown(): boolean {
    return (
      Phaser.Input.Keyboard.JustDown(this.keys[GameConfig.INPUT.JUMP]) ||
      Phaser.Input.Keyboard.JustDown(this.keys[GameConfig.INPUT.JUMP_ALT]) ||
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      Phaser.Input.Keyboard.JustDown(this.cursors.space)
    );
  }

  /**
   * Check if crouch is pressed
   */
  isCrouch(): boolean {
    return (
      this.keys[GameConfig.INPUT.CROUCH].isDown ||
      this.keys[GameConfig.INPUT.CROUCH_ALT].isDown ||
      this.cursors.down.isDown
    );
  }

  /**
   * Check if hologram mode is pressed
   */
  isHologram(): boolean {
    return Phaser.Input.Keyboard.JustDown(this.keys[GameConfig.INPUT.HOLOGRAM]);
  }

  /**
   * Check for double tap on left key
   */
  isDoubleTapLeft(): boolean {
    return this.checkDoubleTap(GameConfig.INPUT.LEFT);
  }

  /**
   * Check for double tap on right key
   */
  isDoubleTapRight(): boolean {
    return this.checkDoubleTap(GameConfig.INPUT.RIGHT);
  }

  /**
   * Check for double tap on jump key
   */
  isDoubleTapJump(): boolean {
    return (
      this.checkDoubleTap(GameConfig.INPUT.JUMP) ||
      this.checkDoubleTap(GameConfig.INPUT.JUMP_ALT)
    );
  }

  private checkDoubleTap(keyName: string): boolean {
    const key = this.keys[keyName];
    if (Phaser.Input.Keyboard.JustDown(key)) {
      const now = Date.now();
      const lastTap = this.lastTapTime[keyName] || 0;

      if (now - lastTap < this.DOUBLE_TAP_THRESHOLD) {
        this.lastTapTime[keyName] = 0; // Reset to prevent triple-tap detection
        return true;
      }

      this.lastTapTime[keyName] = now;
    }
    return false;
  }

  /**
   * Increment jump count (for double jump tracking)
   */
  incrementJumpCount(): void {
    this.jumpCount++;
  }

  /**
   * Reset jump count (when landing on ground)
   */
  resetJumpCount(): void {
    this.jumpCount = 0;
  }

  /**
   * Check if player can still jump (has jumps remaining)
   */
  canJump(): boolean {
    return this.jumpCount < this.MAX_JUMPS;
  }

  /**
   * Get current jump count
   */
  getJumpCount(): number {
    return this.jumpCount;
  }

  /**
   * Check if this is the first jump
   */
  isFirstJump(): boolean {
    return this.jumpCount === 0;
  }

  /**
   * Check if this is the second jump (double jump)
   */
  isSecondJump(): boolean {
    return this.jumpCount === 1;
  }

  /**
   * Destroy the input manager and clean up
   */
  destroy(): void {
    // Keys are managed by Phaser's keyboard manager, no need to manually destroy
    this.keys = {};
  }
}
