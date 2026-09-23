/**
 * Enemy Entity
 * Basic enemy with patrol AI behavior
 */

import * as Phaser from "phaser";

export enum EnemyBehavior {
  PATROL = "patrol",
  FLYING = "flying",
  CHASING = "chasing",
  STATIONARY = "stationary",
}

export class Enemy extends Phaser.Physics.Arcade.Sprite {
  private patrolStartX: number;
  private patrolEndX: number;
  private patrolSpeed: number = 100;
  private direction: number = 1; // 1 for right, -1 for left
  private enemyType: string;
  private behavior: EnemyBehavior;
  private player: Phaser.Physics.Arcade.Sprite | null = null;
  private chaseSpeed: number = 80;
  private chaseRange: number = 200;
  private originalY: number;
  private floatOffset: number = 0;
  private floatSpeed: number = 0.002;
  private floatAmplitude: number = 10;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    texture: string = "enemy_ghost",
    patrolDistance: number = 100,
    behavior: EnemyBehavior = EnemyBehavior.PATROL,
  ) {
    super(scene, x, y, texture);

    // Add to scene and enable physics
    scene.add.existing(this);
    scene.physics.add.existing(this);

    // Set up properties
    this.setOrigin(0.5, 1);
    this.setDepth(7);
    this.setScale(0.25); // Scale down enemies to appropriate size
    this.enemyType = texture;
    this.behavior = behavior;
    this.originalY = y;

    // Set up patrol area
    this.patrolStartX = x - patrolDistance;
    this.patrolEndX = x + patrolDistance;

    // Configure physics based on behavior
    this.configurePhysics();

    console.log(
      `Enemy: Created ${texture} with ${behavior} behavior at position ${x}, ${y}`,
    );
  }

  private configurePhysics(): void {
    this.setCollideWorldBounds(true);

    switch (this.behavior) {
      case EnemyBehavior.PATROL:
        this.setVelocityX(this.patrolSpeed * this.direction);
        break;
      case EnemyBehavior.FLYING:
        // For flying enemies, disable gravity
        const body = this.body as Phaser.Physics.Arcade.Body;
        if (body) {
          body.setGravityY(0);
        }
        this.setVelocityX(this.patrolSpeed * this.direction);
        break;
      case EnemyBehavior.CHASING:
        this.setVelocityX(0);
        break;
      case EnemyBehavior.STATIONARY:
        this.setVelocityX(0);
        break;
    }
  }

  /**
   * Set player reference for chasing behavior
   */
  setPlayer(player: Phaser.Physics.Arcade.Sprite): void {
    this.player = player;
  }

  /**
   * Update enemy AI - call this every frame
   * @param _delta Time since last update in milliseconds (unused, kept for interface consistency)
   * @param time Current time
   */
  update(_delta: number, time: number): void {
    switch (this.behavior) {
      case EnemyBehavior.PATROL:
        this.updatePatrol();
        break;
      case EnemyBehavior.FLYING:
        this.updateFlying(time);
        break;
      case EnemyBehavior.CHASING:
        this.updateChasing();
        break;
      case EnemyBehavior.STATIONARY:
        // No movement
        break;
    }
  }

  private updatePatrol(): void {
    if (this.x >= this.patrolEndX) {
      this.direction = -1;
      this.setVelocityX(this.patrolSpeed * this.direction);
      this.setFlipX(true);
    } else if (this.x <= this.patrolStartX) {
      this.direction = 1;
      this.setVelocityX(this.patrolSpeed * this.direction);
      this.setFlipX(false);
    }
  }

  private updateFlying(time: number): void {
    // Horizontal patrol
    if (this.x >= this.patrolEndX) {
      this.direction = -1;
      this.setVelocityX(this.patrolSpeed * this.direction);
      this.setFlipX(true);
    } else if (this.x <= this.patrolStartX) {
      this.direction = 1;
      this.setVelocityX(this.patrolSpeed * this.direction);
      this.setFlipX(false);
    }

    // Vertical floating
    this.floatOffset = Math.sin(time * this.floatSpeed) * this.floatAmplitude;
    this.y = this.originalY + this.floatOffset;
  }

  private updateChasing(): void {
    if (!this.player) return;

    const distance = Phaser.Math.Distance.Between(
      this.x,
      this.y,
      this.player.x,
      this.player.y,
    );

    if (distance < this.chaseRange) {
      // Chase player
      if (this.player.x > this.x) {
        this.setVelocityX(this.chaseSpeed);
        this.setFlipX(false);
      } else {
        this.setVelocityX(-this.chaseSpeed);
        this.setFlipX(true);
      }
    } else {
      // Stop when out of range
      this.setVelocityX(0);
    }
  }

  /**
   * Set patrol speed
   */
  setPatrolSpeed(speed: number): void {
    this.patrolSpeed = speed;
    if (
      this.behavior === EnemyBehavior.PATROL ||
      this.behavior === EnemyBehavior.FLYING
    ) {
      this.setVelocityX(speed * this.direction);
    }
  }

  /**
   * Set chase parameters
   */
  setChaseParameters(speed: number, range: number): void {
    this.chaseSpeed = speed;
    this.chaseRange = range;
  }

  /**
   * Get enemy type
   */
  getEnemyType(): string {
    return this.enemyType;
  }

  /**
   * Get enemy behavior
   */
  getBehavior(): EnemyBehavior {
    return this.behavior;
  }

  /**
   * Pause enemy movement
   */
  pause(): void {
    this.setVelocityX(0);
    this.setVelocityY(0);
  }

  /**
   * Resume enemy movement
   */
  resume(): void {
    this.configurePhysics();
  }
}
