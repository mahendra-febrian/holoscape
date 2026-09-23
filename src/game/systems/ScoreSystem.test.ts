/**
 * Score System Tests
 * Tests for score tracking and management
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { ScoreSystem } from './ScoreSystem';

describe('ScoreSystem', () => {
  let scoreSystem: ScoreSystem;

  beforeEach(() => {
    scoreSystem = new ScoreSystem();
  });

  it('should initialize with zero score', () => {
    expect(scoreSystem.getScore()).toBe(0);
    expect(scoreSystem.getCoinsCollected()).toBe(0);
  });

  it('should add coins correctly', () => {
    scoreSystem.addCoins(5);
    expect(scoreSystem.getCoinsCollected()).toBe(5);
    expect(scoreSystem.getScore()).toBe(50); // 5 coins * 10 points each
  });

  it('should add points correctly', () => {
    scoreSystem.addPoints(100);
    expect(scoreSystem.getScore()).toBe(100);
  });

  it('should track total score from multiple sources', () => {
    scoreSystem.addCoins(3);
    scoreSystem.addPoints(50);
    expect(scoreSystem.getScore()).toBe(80); // 30 from coins + 50 points
    expect(scoreSystem.getCoinsCollected()).toBe(3);
  });

  it('should reset score correctly', () => {
    scoreSystem.addCoins(10);
    scoreSystem.addPoints(100);
    scoreSystem.reset();
    
    expect(scoreSystem.getScore()).toBe(0);
    expect(scoreSystem.getCoinsCollected()).toBe(0);
  });

  it('should detect new high score', () => {
    scoreSystem.addCoins(10);
    expect(scoreSystem.isNewHighScore()).toBe(true);
  });

  it('should update high score', () => {
    scoreSystem.addCoins(10);
    scoreSystem.updateHighScore();
    expect(scoreSystem.getHighScore()).toBe(100);
  });

  it('should not update high score if score is lower', () => {
    scoreSystem.addCoins(5);
    scoreSystem.updateHighScore();
    const firstHighScore = scoreSystem.getHighScore();
    
    scoreSystem.reset();
    scoreSystem.addCoins(2);
    scoreSystem.updateHighScore();
    
    expect(scoreSystem.getHighScore()).toBe(firstHighScore);
  });
});