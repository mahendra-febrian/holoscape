/**
 * Score System
 * Manages player score and scoring events
 */

export class ScoreSystem {
  private score: number = 0;
  private highScore: number = 0;
  private coinsCollected: number = 0;
  private readonly COIN_VALUE: number = 10;

  constructor() {
    this.loadHighScore();
    console.log('ScoreSystem: Initialized');
  }

  /**
   * Add coins to score
   * @param amount Number of coins collected
   */
  addCoins(amount: number): void {
    this.coinsCollected += amount;
    this.score += amount * this.COIN_VALUE;
    console.log(`ScoreSystem: Added ${amount} coins, total score: ${this.score}`);
  }

  /**
   * Add points directly
   * @param points Number of points to add
   */
  addPoints(points: number): void {
    this.score += points;
    console.log(`ScoreSystem: Added ${points} points, total score: ${this.score}`);
  }

  /**
   * Get current score
   */
  getScore(): number {
    return this.score;
  }

  /**
   * Get high score
   */
  getHighScore(): number {
    return this.highScore;
  }

  /**
   * Get coins collected
   */
  getCoinsCollected(): number {
    return this.coinsCollected;
  }

  /**
   * Check if current score is a new high score
   */
  isNewHighScore(): boolean {
    return this.score > this.highScore;
  }

  /**
   * Update high score if current score is higher
   */
  updateHighScore(): void {
    if (this.isNewHighScore()) {
      this.highScore = this.score;
      this.saveHighScore();
      console.log(`ScoreSystem: New high score: ${this.highScore}`);
    }
  }

  /**
   * Reset score (for new game)
   */
  reset(): void {
    this.score = 0;
    this.coinsCollected = 0;
    console.log('ScoreSystem: Reset');
  }

  private loadHighScore(): void {
    try {
      const saved = localStorage.getItem('holoscape_highscore');
      if (saved) {
        this.highScore = parseInt(saved, 10);
        console.log(`ScoreSystem: Loaded high score: ${this.highScore}`);
      }
    } catch (error) {
      console.error('ScoreSystem: Failed to load high score', error);
    }
  }

  private saveHighScore(): void {
    try {
      localStorage.setItem('holoscape_highscore', this.highScore.toString());
    } catch (error) {
      console.error('ScoreSystem: Failed to save high score', error);
    }
  }
}