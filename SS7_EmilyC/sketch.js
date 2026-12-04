/*
Name: Emily C.
Title: Autumn Trees
Building from previous short Studies

Instructions:
Hold any key and move the mouse to create autumn leaves.
*/

// Canvas size and center
let canvasSize = 600;
let centerX = 300;

// Create three tree objects
let tree1;
let tree2;
let tree3;

function setup() {
  createCanvas(canvasSize, canvasSize);
  background(224, 205, 170);

  // Create three objects from the AutumnTree class
  tree1 = new AutumnTree(125, 250, 130);
  tree2 = new AutumnTree(300, 230, 150);
  tree3 = new AutumnTree(475, 250, 130);
}

function draw() {

  background(224, 205, 170);

  // Move and draw the first tree
  tree1.move();
  tree1.draw();

  // Move and draw the second tree
  tree2.move();
  tree2.draw();

  // Move and draw the third tree
  tree3.move();
  tree3.draw();

  // Create leaves while a key is pressed
  if (keyIsPressed) {

    let i = 0;

    while (i < 5) {

      let leafX = mouseX + random(-30, 30);
      let leafY = mouseY + random(-30, 30);

      // Choose leaf color based on mouse position
      if (mouseX > 400) {
        fill(190, 65, 20);
      } else if (mouseX > centerX) {
        fill(230, 120, 30);
      } else {
        fill(245, 200, 60);
      }

      noStroke();

      // Draw the leaves
      triangle(
        leafX, leafY,
        leafX - 4, leafY + 6,
        leafX + 4, leafY + 6
      );

      i++;
    }
  }
}

// Parent class
class Tree {

  // Constructor stores the position and size of each tree
  constructor(x, y, size) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.moveX = 0;
    this.moveY = 0;
  }

  // Method 1: Give the tree a small random movement
  move() {
    this.moveX = random(-1, 1);
    this.moveY = random(-1, 1);
  }

  // Method 2: Draw the tree (defined in the child class)
  draw() {}
}

// Child class inherits properties and methods from Tree
class AutumnTree extends Tree {

  constructor(x, y, size) {
    super(x, y, size);
  }

  // Draw the trunk and green top of the tree
  draw() {

    // Draw the trunk
    fill(110, 70, 40);

    rect(
      this.x - 15 + this.moveX,
      this.y + 50 + this.moveY,
      30,
      200
    );

    // Draw the green top
    fill(40, 100, 40);

    ellipse(
      this.x + this.moveX,
      this.y + this.moveY,
      this.size,
      this.size
    );
  }
}

// Considerations: i tried to follow professors examples 
// from the ssesion uploaded on github to make this assignement 
//since i was absent.