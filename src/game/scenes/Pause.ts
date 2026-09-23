/**
 * Pause Menu Scene
 * Handles game pause state with resume, restart, and menu options
 */

import * as Phaser from "phaser";

export class Pause extends Phaser.Scene {
  private background: Phaser.GameObjects.Rectangle;
  private pauseText: Phaser.GameObjects.Text;
  private resumeButton: Phaser.GameObjects.Text;
  private restartButton: Phaser.GameObjects.Text;
  private menuButton: Phaser.GameObjects.Text;
  private instructionText: Phaser.GameObjects.Text;

  constructor() {
    super("Pause");
  }

  create() {
    console.log("Pause Scene: Creating pause menu");

    // Create semi-transparent background overlay
    this.background = this.add.rectangle(512, 384, 1024, 768, 0x000000, 0.7);
    this.background.setScrollFactor(0);
    this.background.setDepth(1000);

    // Create PAUSED text
    this.pauseText = this.add.text(512, 200, "PAUSED", {
      fontFamily: "Arial Black",
      fontSize: 64,
      color: "#ffffff",
      stroke: "#000000",
      strokeThickness: 8,
      align: "center",
    });
    this.pauseText.setOrigin(0.5);
    this.pauseText.setScrollFactor(0);
    this.pauseText.setDepth(1001);

    // Create Resume button
    this.resumeButton = this.add.text(512, 320, "Resume", {
      fontFamily: "Arial",
      fontSize: 32,
      color: "#00ff00",
      stroke: "#000000",
      strokeThickness: 4,
      align: "center",
    });
    this.resumeButton.setOrigin(0.5);
    this.resumeButton.setScrollFactor(0);
    this.resumeButton.setDepth(1001);
    this.resumeButton.setInteractive({ useHandCursor: true });
    this.resumeButton.on("pointerover", () => {
      this.resumeButton.setScale(1.1);
      this.resumeButton.setColor("#00ffff");
    });
    this.resumeButton.on("pointerout", () => {
      this.resumeButton.setScale(1);
      this.resumeButton.setColor("#00ff00");
    });
    this.resumeButton.on("pointerdown", () => {
      console.log("Pause Scene: Resuming game");
      this.scene.resume("Game");
      this.scene.stop();
    });

    // Create Restart button
    this.restartButton = this.add.text(512, 400, "Restart Level", {
      fontFamily: "Arial",
      fontSize: 32,
      color: "#ffff00",
      stroke: "#000000",
      strokeThickness: 4,
      align: "center",
    });
    this.restartButton.setOrigin(0.5);
    this.restartButton.setScrollFactor(0);
    this.restartButton.setDepth(1001);
    this.restartButton.setInteractive({ useHandCursor: true });
    this.restartButton.on("pointerover", () => {
      this.restartButton.setScale(1.1);
      this.restartButton.setColor("#ffffff");
    });
    this.restartButton.on("pointerout", () => {
      this.restartButton.setScale(1);
      this.restartButton.setColor("#ffff00");
    });
    this.restartButton.on("pointerdown", () => {
      console.log("Pause Scene: Restarting level");
      this.scene.stop("Game");
      this.scene.stop();
      this.scene.restart();
    });

    // Create Main Menu button
    this.menuButton = this.add.text(512, 480, "Main Menu", {
      fontFamily: "Arial",
      fontSize: 32,
      color: "#ff0000",
      stroke: "#000000",
      strokeThickness: 4,
      align: "center",
    });
    this.menuButton.setOrigin(0.5);
    this.menuButton.setScrollFactor(0);
    this.menuButton.setDepth(1001);
    this.menuButton.setInteractive({ useHandCursor: true });
    this.menuButton.on("pointerover", () => {
      this.menuButton.setScale(1.1);
      this.menuButton.setColor("#ff6666");
    });
    this.menuButton.on("pointerout", () => {
      this.menuButton.setScale(1);
      this.menuButton.setColor("#ff0000");
    });
    this.menuButton.on("pointerdown", () => {
      console.log("Pause Scene: Returning to main menu");
      this.scene.stop("Game");
      this.scene.stop();
      this.scene.start("MainMenu");
    });

    // Create instruction text
    this.instructionText = this.add.text(512, 600, "Press ESC or P to resume", {
      fontFamily: "Arial",
      fontSize: 18,
      color: "#aaaaaa",
      stroke: "#000000",
      strokeThickness: 2,
      align: "center",
    });
    this.instructionText.setOrigin(0.5);
    this.instructionText.setScrollFactor(0);
    this.instructionText.setDepth(1001);

    // Handle ESC or P key to resume
    if (this.input.keyboard) {
      this.input.keyboard.on("keydown-ESC", () => {
        console.log("Pause Scene: Resuming game via ESC");
        this.scene.resume("Game");
        this.scene.stop();
      });

      this.input.keyboard.on("keydown-P", () => {
        console.log("Pause Scene: Resuming game via P");
        this.scene.resume("Game");
        this.scene.stop();
      });
    }

    console.log("Pause Scene: Pause menu created successfully");
  }
}
