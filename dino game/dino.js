//Dino Game : Class Based Implementation
class DinoGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.score = 0;
    this.lives = 3;
    this.gameOver = false;

  }

  start() {
    this.reset();
    this.update();
  }

  reset() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.score = 0;
    this.lives = 3;
    this.gameOver = false;
  }

  update() {
    if (this.gameOver) {
      this.displayGameOver();
      return;
    }

  }
}

const game = new DinoGame();



