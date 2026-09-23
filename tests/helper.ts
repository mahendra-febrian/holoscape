/**
 * Phaser 4 Test Helper
 * Provides utilities for creating headless Phaser game instances for testing
 */

import Phaser from "phaser";
import { Game, Scene } from "phaser";

let currentGame: Game | null = null;

// Export Phaser for use in tests
export { Phaser };

/**
 * Creates a headless Phaser game instance for testing
 * @param config Optional game configuration overrides
 * @returns Promise that resolves with the created scene
 */
export async function createGame(
  config?: Phaser.Types.Core.GameConfig,
): Promise<Scene> {
  // Destroy any existing game first
  if (currentGame) {
    destroyGame();
  }

  const defaultConfig: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 1024,
    height: 768,
    parent: null,
    backgroundColor: "#000000",
    scene: class TestScene extends Scene {
      constructor() {
        super("TestScene");
      }

      create() {
        // Signal that the scene is ready
        this.events.emit("ready");
      }
    },
    physics: {
      default: "arcade",
      arcade: {
        gravity: { y: 300 },
        debug: false,
      },
    },
    callbacks: {
      postBoot: () => {
        // Game is ready
      },
    },
  };

  const finalConfig = { ...defaultConfig, ...config };

  return new Promise<Scene>((resolve, reject) => {
    try {
      currentGame = new Game(finalConfig);

      // Wait for the scene to be ready
      currentGame.events.once("ready", () => {
        const scene = currentGame!.scene.getScene("TestScene");
        if (scene) {
          resolve(scene);
        } else {
          reject(new Error("Failed to get test scene"));
        }
      });

      // Timeout fallback
      setTimeout(() => {
        if (currentGame && !currentGame.scene.getScene("TestScene")) {
          reject(new Error("Game creation timeout"));
        }
      }, 5000);
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Destroys the current game instance and cleans up
 */
export function destroyGame(): void {
  if (currentGame) {
    try {
      currentGame.destroy(true);
    } catch (error) {
      console.error("Error destroying game:", error);
    }
    currentGame = null;
  }
}

/**
 * Gets the current game instance
 * @returns The current Game instance or null
 */
export function getGame(): Game | null {
  return currentGame;
}

/**
 * Waits for a specified number of frames
 * Useful for testing physics and animations
 * @param frames Number of frames to wait
 * @returns Promise that resolves after the specified frames
 */
export async function waitForFrames(frames: number): Promise<void> {
  return new Promise<void>((resolve) => {
    let frameCount = 0;

    const game = getGame();
    if (!game) {
      resolve();
      return;
    }

    const listener = () => {
      frameCount++;
      if (frameCount >= frames) {
        game.events.off("update", listener);
        resolve();
      }
    };

    game.events.on("update", listener);
  });
}

/**
 * Creates a simple test scene with basic setup
 * @param sceneKey The key for the scene
 * @returns A scene class that can be used in game config
 */
export function createTestScene(sceneKey: string = "TestScene"): typeof Scene {
  return class extends Scene {
    constructor() {
      super(sceneKey);
    }

    create() {
      this.events.emit("ready");
    }
  };
}

/**
 * Simulates a key press event for testing
 * @param scene The scene to simulate the key press on
 * @param keyCode The key code to simulate
 */
export function simulateKeyPress(scene: Scene, keyCode: number): void {
  const event = new KeyboardEvent("keydown", {
    keyCode: keyCode,
    code: String.fromCharCode(keyCode),
  });
  scene.input.keyboard!.emit("keydown", event);
}

/**
 * Simulates a key release event for testing
 * @param scene The scene to simulate the key release on
 * @param keyCode The key code to simulate
 */
export function simulateKeyRelease(scene: Scene, keyCode: number): void {
  const event = new KeyboardEvent("keyup", {
    keyCode: keyCode,
    code: String.fromCharCode(keyCode),
  });
  scene.input.keyboard!.emit("keyup", event);
}
