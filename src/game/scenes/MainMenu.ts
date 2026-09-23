import * as Phaser from "phaser";
import { ALL_LEVELS } from "../config/LevelData";
import { LevelSystem } from "../systems/LevelSystem";
import { LevelManager } from "../systems/LevelManager";

export class MainMenu extends Phaser.Scene {
  background: Phaser.GameObjects.Image;
  logo: Phaser.GameObjects.Image;
  title: Phaser.GameObjects.Text;
  levelButtons: Phaser.GameObjects.Text[] = [];
  private levelSystem: LevelSystem;
  private levelManager: LevelManager;
  private progressText: Phaser.GameObjects.Text;

  constructor() {
    super("MainMenu");
  }

  create() {
    console.log("MainMenu Scene: Creating main menu");

    this.background = this.add.image(512, 384, "background");

    this.logo = this.add.image(512, 200, "logo");

    this.title = this.add
      .text(512, 320, "HOLOSCAPE", {
        fontFamily: "Arial Black",
        fontSize: 48,
        color: "#00ffff",
        stroke: "#000000",
        strokeThickness: 8,
        align: "center",
      })
      .setOrigin(0.5);

    // Initialize level system for progress tracking
    this.levelManager = new LevelManager(this);
    this.levelSystem = new LevelSystem(this, this.levelManager);

    // Create level selection buttons
    this.createLevelButtons();

    // Listen for scene wake events to refresh UI
    this.events.on("wake", () => {
      this.updateLevelUI();
    });

    console.log("MainMenu Scene: Main menu created successfully");
  }

  private createLevelButtons(): void {
    const startY = 380;
    const spacing = 50;

    ALL_LEVELS.forEach((level, index) => {
      const levelNumber = index + 1;
      const isUnlocked = this.levelSystem.isLevelUnlocked(level.key);
      const isCompleted = this.levelSystem.isLevelCompleted(level.key);

      // Set button color based on status
      let buttonColor = "#00ffff"; // Cyan for unlocked
      let buttonText = `Level ${levelNumber}`;

      if (!isUnlocked) {
        buttonColor = "#666666"; // Gray for locked
        buttonText = `🔒 Level ${levelNumber}`;
      } else if (isCompleted) {
        buttonText = `✓ Level ${levelNumber}`;
      }

      // Create level button
      const levelButton = this.add
        .text(512, startY + index * spacing, buttonText, {
          fontFamily: "Arial",
          fontSize: 24,
          color: buttonColor,
          stroke: "#000000",
          strokeThickness: 4,
          align: "center",
        })
        .setOrigin(0.5);

      // Make interactive only if unlocked
      if (isUnlocked) {
        levelButton.setInteractive({ useHandCursor: true });
        levelButton.on("pointerover", () => {
          levelButton.setScale(1.1);
          levelButton.setColor("#00ffff");
        });
        levelButton.on("pointerout", () => {
          levelButton.setScale(1);
          levelButton.setColor(buttonColor);
        });
        levelButton.on("pointerdown", () => {
          console.log(`MainMenu: Starting level ${level.key}`);
          this.scene.start("Game", { levelKey: level.key });
        });
      } else {
        // Locked levels don't respond to clicks
        levelButton.setAlpha(0.5);
      }

      this.levelButtons.push(levelButton);
    });

    // Create progress indicator
    const completedCount = this.levelSystem.getCompletedLevelsCount();
    const totalLevels = this.levelSystem.getTotalLevels();
    this.progressText = this.add.text(
      512,
      550,
      `Progress: ${completedCount}/${totalLevels} levels completed`,
      {
        fontFamily: "Arial",
        fontSize: 16,
        color: "#ffffff",
        stroke: "#000000",
        strokeThickness: 2,
        align: "center",
      },
    );
    this.progressText.setOrigin(0.5);

    console.log(
      "MainMenu Scene: Created level selection buttons with unlocking",
    );
  }

  updateLevelUI(): void {
    // Update progress text
    const completedCount = this.levelSystem.getCompletedLevelsCount();
    const totalLevels = this.levelSystem.getTotalLevels();
    this.progressText.setText(
      `Progress: ${completedCount}/${totalLevels} levels completed`,
    );

    // Refresh level buttons to show updated lock/unlock status
    this.levelButtons.forEach((button) => {
      button.destroy();
    });
    this.levelButtons = [];
    this.createLevelButtons();
  }
}
