/**
 * Logger Utility
 * Provides consistent logging throughout the game with different log levels
 */

export enum LogLevel {
  DEBUG = 0,
  INFO = 1,
  WARN = 2,
  ERROR = 3,
}

export class Logger {
  private static currentLevel: LogLevel = LogLevel.DEBUG;
  private static prefix = '[Holoscape]';

  /**
   * Set the minimum log level
   */
  static setLevel(level: LogLevel): void {
    this.currentLevel = level;
  }

  /**
   * Set the log prefix
   */
  static setPrefix(prefix: string): void {
    this.prefix = prefix;
  }

  /**
   * Log debug message
   */
  static debug(message: string, ...args: any[]): void {
    if (this.currentLevel <= LogLevel.DEBUG) {
      console.log(`${this.prefix} DEBUG: ${message}`, ...args);
    }
  }

  /**
   * Log info message
   */
  static info(message: string, ...args: any[]): void {
    if (this.currentLevel <= LogLevel.INFO) {
      console.log(`${this.prefix} INFO: ${message}`, ...args);
    }
  }

  /**
   * Log warning message
   */
  static warn(message: string, ...args: any[]): void {
    if (this.currentLevel <= LogLevel.WARN) {
      console.warn(`${this.prefix} WARN: ${message}`, ...args);
    }
  }

  /**
   * Log error message
   */
  static error(message: string, ...args: any[]): void {
    if (this.currentLevel <= LogLevel.ERROR) {
      console.error(`${this.prefix} ERROR: ${message}`, ...args);
    }
  }
}