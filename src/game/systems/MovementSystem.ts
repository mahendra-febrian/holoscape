/**
 * Movement System
 * Handles physics-based movement for player character including running, jumping, crouching, and dashing
 */

import * as Phaser from "phaser";
import { InputManager } from "./InputManager";
import { GameConfig } from "../config/GameConfig";

export class MovementSystem {
  private sprite: Phaser.Physics.Arcade.Sprite;
  private inputManager: InputManager;

  // Movement state
  private isGrounded: boolean = false;
  private isCrouching: boolean = false;
  private isDashing: boolean = false;
  private dashTimer: number = 0;
  private dashCooldownTimer: number = 0;

  // Game feel improvements
  private coyoteTimeTimer: number = 0; // Time since leaving ground
  private jumpBufferTimer: number = 0; // Time since jump input
  private jumpBuffered: boolean = false; // Whether jump input is buffered

  // Original dimensions for crouching
  private originalHeight: number;
  private originalOffsetY: number;

  constructor(
    sprite: Phaser.Physics.Arcade.Sprite,
    inputManager: InputManager,
  ) {
    this.sprite = sprite;
    this.inputManager = inputManager;

    // Store original dimensions
    this.originalHeight = sprite.height;
    const body = sprite.body as Phaser.Physics.Arcade.Body;
    if (!(body instanceof Phaser.Physics.Arcade.StaticBody)) {
      this.originalOffsetY = body.offset.y;
    } else {
      this.originalOffsetY = 0;
    }

    // Configure physics body
    this.configurePhysics();
  }

  private configurePhysics(): void {
    const body = this.sprite.body as Phaser.Physics.Arcade.Body;

    // Ensure we have a dynamic body, not static
    if (body instanceof Phaser.Physics.Arcade.StaticBody) {
      return;
    }

    // Set body size
    body.setSize(GameConfig.PLAYER.WIDTH, GameConfig.PLAYER.HEIGHT);

    // Enable collision with world bounds
    this.sprite.setCollideWorldBounds(true);

    // Set drag for smooth movement
    body.setDragX(GameConfig.PHYSICS.FRICTION * 1000);

    // Set max velocity
    body.setMaxVelocity(
      GameConfig.MOVEMENT.DASH_SPEED,
      Math.abs(GameConfig.MOVEMENT.JUMP_FORCE) * 2,
    );
  }

  /**
   * Update movement system - call this every frame
   * @param delta Time since last update in milliseconds
   */
  update(delta: number): void {
    this.handleGroundDetection();
    this.handleHorizontalMovement();
    this.handleJumping();
    this.handleCrouching();
    this.handleDashing(delta);
    this.updateTimers(delta);
  }

  private handleGroundDetection(): void {
    const body = this.sprite.body as Phaser.Physics.Arcade.Body;
    const wasGrounded = this.isGrounded;

    // Ensure we have a dynamic body
    if (body instanceof Phaser.Physics.Arcade.StaticBody) {
      return;
    }

    // Check if touching ground or any object below
    this.isGrounded = body.touching.down || body.blocked.down;

    // Handle coyote time - allow jumping shortly after leaving ground
    if (!wasGrounded && this.isGrounded) {
      // Just landed
      this.coyoteTimeTimer = 0;
      this.inputManager.resetJumpCount();
      console.log("MovementSystem: Player landed, jump count reset");

      // Execute buffered jump if there is one
      if (this.jumpBuffered) {
        this.executeJump();
        this.jumpBuffered = false;
        this.jumpBufferTimer = 0;
      }
    } else if (wasGrounded && !this.isGrounded) {
      // Just left ground - start coyote time
      this.coyoteTimeTimer = GameConfig.MOVEMENT.COYOTE_TIME;
      console.log("MovementSystem: Player left ground, coyote time started");
    }
  }

  private handleHorizontalMovement(): void {
    if (this.isDashing) {
      // Don't change horizontal velocity while dashing
      return;
    }

    const body = this.sprite.body as Phaser.Physics.Arcade.Body;

    // Ensure we have a dynamic body
    if (body instanceof Phaser.Physics.Arcade.StaticBody) {
      return;
    }

    let targetVelocityX = 0;

    if (this.inputManager.isLeft()) {
      targetVelocityX = -GameConfig.MOVEMENT.WALK_SPEED;
      this.sprite.setFlipX(true);
    } else if (this.inputManager.isRight()) {
      targetVelocityX = GameConfig.MOVEMENT.WALK_SPEED;
      this.sprite.setFlipX(false);
    }

    // Apply velocity
    body.setVelocityX(targetVelocityX);
  }

  private handleJumping(): void {
    if (this.inputManager.isJumpJustDown()) {
      // Buffer the jump input
      this.jumpBuffered = true;
      this.jumpBufferTimer = GameConfig.MOVEMENT.JUMP_BUFFER_TIME;
      console.log("MovementSystem: Jump input buffered");

      // Try to execute jump immediately if conditions are met
      this.tryExecuteJump();
    }
  }

  private tryExecuteJump(): void {
    // Check if player can jump (either grounded or within coyote time)
    const canJumpFromGround = this.isGrounded;
    const canJumpFromCoyoteTime = this.coyoteTimeTimer > 0;
    const canJumpDouble = this.inputManager.canJump() && !this.isGrounded;

    if (
      (canJumpFromGround || canJumpFromCoyoteTime || canJumpDouble) &&
      this.inputManager.canJump()
    ) {
      this.executeJump();
    }
  }

  private executeJump(): void {
    const body = this.sprite.body as Phaser.Physics.Arcade.Body;

    // Ensure we have a dynamic body
    if (body instanceof Phaser.Physics.Arcade.StaticBody) {
      return;
    }

    // Determine jump force based on whether it's first or second jump
    const jumpForce = this.inputManager.isFirstJump()
      ? GameConfig.MOVEMENT.JUMP_FORCE
      : GameConfig.MOVEMENT.DOUBLE_JUMP_FORCE;

    body.setVelocityY(jumpForce);
    this.inputManager.incrementJumpCount();

    // Reset coyote time after jumping
    this.coyoteTimeTimer = 0;

    console.log(
      `MovementSystem: Jump ${this.inputManager.getJumpCount()} with force ${jumpForce}`,
    );
  }

  private handleCrouching(): void {
    const body = this.sprite.body as Phaser.Physics.Arcade.Body;

    // Ensure we have a dynamic body
    if (body instanceof Phaser.Physics.Arcade.StaticBody) {
      return;
    }

    const wantsToCrouch = this.inputManager.isCrouch();

    if (wantsToCrouch && !this.isCrouching && this.isGrounded) {
      // Start crouching
      this.isCrouching = true;
      body.setSize(GameConfig.PLAYER.WIDTH, GameConfig.PLAYER.CROUCH_HEIGHT);
      body.offset.y =
        this.originalOffsetY +
        (this.originalHeight - GameConfig.PLAYER.CROUCH_HEIGHT);
      console.log("MovementSystem: Started crouching");
    } else if (!wantsToCrouch && this.isCrouching) {
      // Stop crouching
      this.isCrouching = false;
      body.setSize(GameConfig.PLAYER.WIDTH, this.originalHeight);
      body.offset.y = this.originalOffsetY;
      console.log("MovementSystem: Stopped crouching");
    }
  }

  private handleDashing(_delta: number): void {
    if (this.dashCooldownTimer > 0) {
      return; // Dash is on cooldown
    }

    // Check for double-tap dash
    if (this.inputManager.isDoubleTapLeft() && !this.isDashing) {
      this.startDash(-1);
    } else if (this.inputManager.isDoubleTapRight() && !this.isDashing) {
      this.startDash(1);
    }
  }

  private startDash(direction: number): void {
    const body = this.sprite.body as Phaser.Physics.Arcade.Body;

    // Ensure we have a dynamic body
    if (body instanceof Phaser.Physics.Arcade.StaticBody) {
      return;
    }

    this.isDashing = true;
    this.dashTimer = GameConfig.MOVEMENT.DASH_DURATION;

    // Apply dash velocity
    body.setVelocityX(direction * GameConfig.MOVEMENT.DASH_SPEED);

    console.log(`MovementSystem: Started dash in direction ${direction}`);
  }

  private updateTimers(delta: number): void {
    // Update dash timer
    if (this.isDashing) {
      this.dashTimer -= delta;
      if (this.dashTimer <= 0) {
        this.endDash();
      }
    }

    // Update dash cooldown timer
    if (this.dashCooldownTimer > 0) {
      this.dashCooldownTimer -= delta;
      if (this.dashCooldownTimer < 0) {
        this.dashCooldownTimer = 0;
      }
    }

    // Update coyote time timer
    if (this.coyoteTimeTimer > 0) {
      this.coyoteTimeTimer -= delta;
      if (this.coyoteTimeTimer < 0) {
        this.coyoteTimeTimer = 0;
      }
    }

    // Update jump buffer timer
    if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer -= delta;
      if (this.jumpBufferTimer <= 0) {
        this.jumpBuffered = false;
        this.jumpBufferTimer = 0;
      } else if (this.jumpBuffered) {
        // Try to execute buffered jump while timer is active
        this.tryExecuteJump();
      }
    }
  }

  private endDash(): void {
    this.isDashing = false;
    this.dashCooldownTimer = GameConfig.MOVEMENT.DASH_COOLDOWN;
    console.log("MovementSystem: Ended dash, cooldown started");
  }

  // Getters for state
  public getIsGrounded(): boolean {
    return this.isGrounded;
  }

  public getIsCrouching(): boolean {
    return this.isCrouching;
  }

  public getIsDashing(): boolean {
    return this.isDashing;
  }

  public getDashCooldown(): number {
    return this.dashCooldownTimer;
  }

  /**
   * Reset the movement system state
   */
  reset(): void {
    this.isGrounded = false;
    this.isCrouching = false;
    this.isDashing = false;
    this.dashTimer = 0;
    this.dashCooldownTimer = 0;
    this.coyoteTimeTimer = 0;
    this.jumpBufferTimer = 0;
    this.jumpBuffered = false;
    this.inputManager.resetJumpCount();

    // Reset body dimensions
    const body = this.sprite.body as Phaser.Physics.Arcade.Body;
    if (!(body instanceof Phaser.Physics.Arcade.StaticBody)) {
      body.setSize(GameConfig.PLAYER.WIDTH, this.originalHeight);
      body.offset.y = this.originalOffsetY;
    }
  }
}
