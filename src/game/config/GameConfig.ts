/**
 * Game Configuration Constants
 * Centralized configuration for Holoscape game mechanics and physics
 */

export const GameConfig = {
  // Game dimensions
  GAME_WIDTH: 1024,
  GAME_HEIGHT: 768,

  // Physics configuration
  PHYSICS: {
    GRAVITY_Y: 800,
    GRAVITY_X: 0,
    FRICTION: 0.95,
    BOUNCE: 0.0,
  },

  // Movement speeds (pixels per second)
  MOVEMENT: {
    WALK_SPEED: 200,
    RUN_SPEED: 350,
    JUMP_FORCE: -500,
    DOUBLE_JUMP_FORCE: -400,
    DASH_SPEED: 800,
    DASH_DURATION: 150, // milliseconds
    DASH_COOLDOWN: 500, // milliseconds
    COYOTE_TIME: 150, // milliseconds - time after leaving ground where jump is still allowed
    JUMP_BUFFER_TIME: 100, // milliseconds - time to remember jump input before landing
  },

  // Input key mappings
  INPUT: {
    LEFT: "A",
    RIGHT: "D",
    JUMP: "SPACE",
    JUMP_ALT: "W",
    CROUCH: "SHIFT",
    CROUCH_ALT: "S",
    HOLOGRAM: "E",
  },

  // Player dimensions
  PLAYER: {
    WIDTH: 32,
    HEIGHT: 48,
    CROUCH_HEIGHT: 24,
  },

  // Hologram mode configuration
  HOLOGRAM: {
    MAX_ENERGY: 100,
    ENERGY_DRAIN_RATE: 20, // per second
    ENERGY_REGEN_RATE: 10, // per second
    COOLDOWN: 1000, // milliseconds
  },

  // Camera settings
  CAMERA: {
    FOLLOW_LERP: 0.08,
    FOLLOW_OFFSET_X: 0,
    FOLLOW_OFFSET_Y: 100,
  },

  // Game world settings
  WORLD: {
    TILE_SIZE: 32,
  },

  // Level settings
  LEVEL: {
    LEVEL_1_KEY: "level_1",
    LEVEL_2_KEY: "level_2",
    LEVEL_3_KEY: "level_3",
  },

  // Visual effects configuration
  VISUAL_EFFECTS: {
    // Cyberpunk color palette
    COLORS: {
      PRIMARY_CYAN: 0x00ffff,
      SECONDARY_MAGENTA: 0xff00ff,
      ACCENT_PURPLE: 0x9900ff,
      BACKGROUND_DARK: 0x0a0a1a,
      HIGHLIGHT_PINK: 0xff0099,
      ENERGY_GREEN: 0x00ff00,
      NEON_ORANGE: 0xff6600,
      NEON_BLUE: 0xaaddff,
    },
    // Ambient particle settings
    AMBIENT_PARTICLES: {
      DUST_DENSITY: 1, // Particles per 200ms
      WIND_FREQUENCY: 300, // ms between wind particles
      SPARKLE_FREQUENCY: 100, // ms between hologram sparkles
    },
    // Hologram feedback settings
    HOLOGRAM_FEEDBACK: {
      FLASH_DURATION: 200, // ms for screen flash
      COLOR_SHIFT_DURATION: 500, // ms for background color shift
      UI_PULSE_DURATION: 300, // ms for UI pulse effect
    },
    // Performance settings
    PERFORMANCE: {
      ENABLE_AMBIENT_EFFECTS: true,
      MAX_PARTICLES: 100,
      REDUCE_EFFECTS_ON_LOW_FPS: true,
    },
  },
} as const;

// Type exports for better TypeScript support
export type GameConfigType = typeof GameConfig;

// Visual effects color constants for easy access
export const CyberpunkColors = {
  PRIMARY_CYAN: 0x00ffff,
  SECONDARY_MAGENTA: 0xff00ff,
  ACCENT_PURPLE: 0x9900ff,
  BACKGROUND_DARK: 0x0a0a1a,
  HIGHLIGHT_PINK: 0xff0099,
  ENERGY_GREEN: 0x00ff00,
  NEON_ORANGE: 0xff6600,
  NEON_BLUE: 0xaaddff,
};
