/**
 * Logger Utility Tests
 * Tests for logging functionality
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { Logger, LogLevel } from './Logger';

describe('Logger', () => {
  beforeEach(() => {
    Logger.setLevel(LogLevel.DEBUG);
    Logger.setPrefix('[Test]');
  });

  it('should have log levels defined', () => {
    expect(LogLevel.DEBUG).toBe(0);
    expect(LogLevel.INFO).toBe(1);
    expect(LogLevel.WARN).toBe(2);
    expect(LogLevel.ERROR).toBe(3);
  });

  it('should set log level', () => {
    Logger.setLevel(LogLevel.INFO);
    expect(() => Logger.setLevel(LogLevel.WARN)).not.toThrow();
  });

  it('should set prefix', () => {
    expect(() => Logger.setPrefix('[Custom]')).not.toThrow();
  });

  it('should log debug messages', () => {
    Logger.setLevel(LogLevel.DEBUG);
    expect(() => Logger.debug('Test debug message')).not.toThrow();
  });

  it('should log info messages', () => {
    Logger.setLevel(LogLevel.INFO);
    expect(() => Logger.info('Test info message')).not.toThrow();
  });

  it('should log warning messages', () => {
    Logger.setLevel(LogLevel.WARN);
    expect(() => Logger.warn('Test warning message')).not.toThrow();
  });

  it('should log error messages', () => {
    Logger.setLevel(LogLevel.ERROR);
    expect(() => Logger.error('Test error message')).not.toThrow();
  });

  it('should handle additional arguments', () => {
    expect(() => Logger.info('Test with args', { data: 123 }, 'extra')).not.toThrow();
  });
});