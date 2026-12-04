/*
Name: Emily C.
Title: Autumn Forest
Instructions:
Hold any key and drag the mouse to create leaves.
Press C to clear all the leaves.
*/

let canvasSize = 600;
let centerX = 300;

// Arrays for the leaves
let leafX = [];
let leafY = [];

let treeMoveX = 0;
let treeMoveY = 0;

function setup() {
  createCanvas(canvasSize, canvasSize);
  background(224, 205, 170);
}

function draw() {

  background(224, 205, 170);

  treeMoveX = random(-1, 1);
  treeMoveY = random(-1, 1);

  drawTrees();

  // Draw all the leaves stored in the arrays
  for (let i = 0; i < leafX.length; i++) {

    if (leafX[i] > 400) {
      fill(190, 65, 20);
    } else if (leafX[i] > centerX) {
      fill(230, 120, 30);
    } else {
      fill(245, 200, 60);
    }

    noStroke();

    triangle(
      leafX[i], leafY[i],
      leafX[i] - 4, leafY[i] + 6,
      leafX[i] + 4, leafY[i] + 6
    );
  }
}

function mouseDragged() {

  if (keyIsPressed) {

    let i = 0;

    while (i < 2) {

      let newLeafX = mouseX + random(-30, 30);
      let newLeafY = mouseY + random(-30, 30);

      leafX.push(newLeafX);
      leafY.push(newLeafY);

      i++;
    }
  }
}

function keyPressed() {

  if (key == 'c' || key == 'C') {
    leafX = [];
    leafY = [];
  }
}

function drawTrees() {

  for (let i = 0; i < 3; i++) {

    let treeX = 125 + i * 175;
    let treeY = 250;
    let treeSize = 130;

    if (i == 1) {
      treeY = 230;
      treeSize = 150;
    }

    fill(110, 70, 40);

    rect(
      treeX - 15 + treeMoveX,
      treeY + 50 + treeMoveY,
      30,
      200
    );

    fill(40, 100, 40);

    ellipse(
      treeX + treeMoveX,
      treeY + treeMoveY,
      treeSize,
      treeSize
    );
  }
}




