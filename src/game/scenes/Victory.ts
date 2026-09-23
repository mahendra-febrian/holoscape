import * as Phaser from "phaser";
import { ParticleSystem } from "../components/ParticleSystem";

export class Victory extends Phaser.Scene {
  private background: Phaser.GameObjects.Image;
  private victoryText: Phaser.GameObjects.Text;
  private scoreText: Phaser.GameObjects.Text;
  private instructionText: Phaser.GameObjects.Text;
  private finalScore: number = 0;
  private particleSystem: ParticleSystem;

  constructor() {
    super("Victory");
  }

  init(data: { score: number }) {
    this.finalScore = data.score || 0;
    console.log("Victory Scene: Final score:", this.finalScore);
  }

  create() {
    console.log("Victory Scene: Creating victory screen");

    // Initialize particle system
    this.particleSystem = new ParticleSystem(this);

    // Create background
    this.background = this.add.image(512, 384, "background");
    this.background.setAlpha(0.3);

    // Create victory title
    this.victoryText = this.add.text(512, 200, "VICTORY!", {
      fontFamily: "Arial Black",
      fontSize: 64,
      color: "#00ff00",
      stroke: "#000000",
      strokeThickness: 8,
      align: "center",
    });
    this.victoryText.setOrigin(0.5);

    // Create completion message
    const completionText = this.add.text(
      512,
      280,
      "You have completed all levels!",
      {
        fontFamily: "Arial",
        fontSize: 24,
        color: "#ffffff",
        stroke: "#000000",
        strokeThickness: 4,
        align: "center",
      },
    );
    completionText.setOrigin(0.5);

    // Create score display
    this.scoreText = this.add.text(
      512,
      350,
      `Final Score: ${this.finalScore}`,
      {
        fontFamily: "Arial",
        fontSize: 32,
        color: "#ffff00",
        stroke: "#000000",
        strokeThickness: 4,
        align: "center",
      },
    );
    this.scoreText.setOrigin(0.5);

    // Create instruction text
    this.instructionText = this.add.text(
      512,
      450,
      "Click anywhere to return to main menu",
      {
        fontFamily: "Arial",
        fontSize: 18,
        color: "#ffffff",
        stroke: "#000000",
        strokeThickness: 2,
        align: "center",
      },
    );
    this.instructionText.setOrigin(0.5);

    // Create victory celebration particles
    this.particleSystem.createVictoryParticles();

    // Add click handler to return to main menu
    this.input.once("pointerdown", () => {
      console.log("Victory Scene: Returning to main menu");
      this.scene.start("MainMenu");
    });

    console.log("Victory Scene: Victory screen created successfully");
  }
}
