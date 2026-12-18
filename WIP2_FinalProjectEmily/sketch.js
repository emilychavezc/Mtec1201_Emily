/*
Name: Emily C.
Title: Christmas Gift Trivia
Final Project - WIP1

Instructions:
Press ENTER to see the instructions.
Read the instructions for 20 seconds.
Click on the Christmas gifts to answer questions.
You can make up to 4 mistakes.
Open all gifts to win
*/

// Images

let backgroundImage;
let instructionCard;
let soundtrack;
let postit;

let canvasWidth = 1200;
let canvasHeight = 900;

let gameState = "welcome";

let instructionStartTime;
let instructionDuration = 20000;

let gifts = [];

// QUESTIONS AND ANSWERS

let questions = [
  {
    question: "What does POV stand for?",
    answers: ["Power of Video", "Point of View", "Picture of Vision"],
    correct: 1
  },
  {
    question: "What is Barbie's fictional hometown called?",
    answers: ["Dreamland", "Barbieland", "Pink City"],
    correct: 1
  },
  {
    question: "Who is known as the Queen of Pop?",
    answers: ["Rihanna", "Madonna", "Beyonce"],
    correct: 1
  },
  {
    question: "Which country is famous for inventing pizza?",
    answers: ["Greece", "Italy", "France"],
    correct: 1
  },
  {
    question: "What does DM stand for?",
    answers: ["Daily Mail", "Direct Message", "Digital Media"],
    correct: 1
  },
  {
    question: "What is the name of Harry Potter's school?",
    answers: ["Neverland", "Narnia", "Hogwarts"],
    correct: 2
  },
  {
    question: "Which city is known as the Big Apple?",
    answers: ["Chicago", "New York City", "Los Angeles"],
    correct: 1
  },
  {
    question: "How many members were in One Direction?",
    answers: ["4", "5", "6"],
    correct: 1
  },
  {
    question: "What does LOL mean?",
    answers: ["Laughing Out Loud", "Lots of Love", "Little Online Life"],
    correct: 0
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: ["Venus", "Jupiter", "Mars"],
    correct: 2
  },
  {
    question: "What is the name of the snowman in Frozen?",
    answers: ["Sven", "Olaf", "Kristoff"],
    correct: 1
  },
  {
    question: "Is a tomato technically a fruit or a vegetable?",
    answers: ["Vegetable", "Fruit", "Both"],
    correct: 1
  },
  {
    question: "What does Wi-Fi help devices connect to?",
    answers: ["Bluetooth", "The Internet", "Satellite TV"],
    correct: 1
  },
  {
    question: "Who released the album 1989?",
    answers: ["Dua Lipa", "Taylor Swift", "Ariana Grande"],
    correct: 1
  },
  {
    question: "Which country is shaped like a boot?",
    answers: ["Portugal", "Spain", "Italy"],
    correct: 2
  },
  {
    question: "What is the name of the coffee shop in Friends?",
    answers: ["The Daily Cup", "Central Perk", "Coffee House"],
    correct: 1
  },
  {
    question: "What is the fastest land animal?",
    answers: ["Lion", "Horse", "Cheetah"],
    correct: 2
  },
  {
    question: "What is the kingdom called in The Lion King?",
    answers: ["Savannah Land", "Pride Lands", "Magic Kingdom"],
    correct: 1
  },
  {
    question: "What does going viral mean?",
    answers: [
      "Deleting an account",
      "Starting a live stream",
      "A post becoming popular online"
    ],
    correct: 2
  },
  {
    question: "How many colors are traditionally in a rainbow?",
    answers: ["5", "7", "6"],
    correct: 1
  }
];

// CORRECT ANSWER MESSAGES

let correctMessages = [
  "OKAYYYY, main character energy! ✨",
  "Not you actually knowing this 😭",
  "ATE AND LEFT NO CRUMBS.",
  "Someone's chronically online.",
  "Big brain behavior 🧠",
  "We love an educated icon.",
  "Santa is impressed.",
  "Okay bestie, we see you!",
  "Certified genius (for today).",
  "You're literally carrying this game."
];

// WRONG ANSWER MESSAGES

let wrongMessages = [
  "BESTIE... let's not talk about that 💀",
  "The confidence was there. The knowledge wasn't.",
  "It's giving... wrong answer.",
  "Girl, what was that? 😭",
  "Not your brightest moment.",
  "Santa saw that. He's disappointed.",
  "The internet failed you.",
  "Be so for real right now.",
  "I need you to think again.",
  "That answer needs a Christmas miracle."
];

// GAME VARIABLES

let questionOrder = [];
let questionNumber = 0;
let previousFirstQuestion = -1;

let currentQuestion;
let selectedGift;

let mistakes = 0;
let maxMistakes = 4;

let feedbackMessage = "";
let answerWasCorrect = false;


// LOAD IMAGES

function preload() {
  backgroundImage = loadImage("images/treebackground.png");
  instructionCard = loadImage("images/instruction-card.png");
  soundtrack = loadSound("sounds/soundtrack.mp3");
  postit = loadImage("images/post it.png");
}



// SETUP

function setup() {
  createCanvas(canvasWidth, canvasHeight);

  textAlign(CENTER, CENTER);

  // Five colorful gifts
  gifts.push(new Gift(270, 645, 135, 145, color(190, 40, 50)));
  gifts.push(new Gift(395, 650, 135, 145, color(35, 130, 75)));
  gifts.push(new Gift(535, 650, 135, 145, color(55, 100, 190)));
  gifts.push(new Gift(675, 640, 145, 145, color(145, 75, 170)));
  gifts.push(new Gift(830, 650, 110, 145, color(235, 105, 150)));
}

// DRAW

function draw() {

  if (gameState === "welcome") {
    drawWelcome();
  }

  else if (gameState === "instructions") {
    drawInstructions();
  }

  else if (gameState === "game") {
    drawGame();
  }

  else if (gameState === "question") {
    drawQuestion();
  }

  else if (gameState === "feedback") {
    drawFeedback();
  }

  else if (gameState === "win") {
    drawWin();
  }

  else if (gameState === "gameOver") {
    drawGameOver();
  }
}


// BACKGROUND

function drawBackground() {
  image(backgroundImage, 0, 0, width, height);
}


// WELCOME SCREEN

function drawWelcome() {

  drawBackground();

  // Bordeaux rectangle behind the title
  noStroke();
  fill(110, 25, 45);
  rect(250, 305, 700, 90, 15);

  // Bordeaux rectangle behind the subtitle
  fill(110, 25, 45);
  rect(300, 390, 600, 60, 12);

  // Bordeaux rectangle behind PRESS ENTER
  fill(110, 25, 45);
  rect(370, 475, 460, 65, 12);


  textFont("Georgia");
  textStyle(BOLD);
  textSize(48);
  fill(255, 220, 140);
  text("Santa's Christmas Trivia", 600, 350);

  textStyle(NORMAL);
  textSize(24);
  fill(255);
  text("A little holiday challenge awaits you...", 600, 420);

  textStyle(BOLD);
  textSize(25);
  fill(255, 220, 140);
  text("PRESS ENTER TO START", 600, 510);

  stroke(255, 220, 140);
  strokeWeight(2);
  line(435, 545, 765, 545);
  noStroke();
}


// INSTRUCTIONS SCREEN

function drawInstructions() {

  drawBackground();

  // Instruction card
  image(instructionCard, 230, 170, 740, 560);

  let elapsedTime = millis() - instructionStartTime;
  let secondsLeft = ceil((instructionDuration - elapsedTime) / 1000);

  // Title
  textFont("Georgia");
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  textSize(42);
  fill(105, 35, 25);
  text("How to Play", 600, 310);

  // Instructions
  textFont("Georgia");
  textStyle(NORMAL);
  textSize(23);
  fill(65, 39, 25);

  text("1. Click on a Christmas gift to reveal a question.", 600, 360);
  text("2. Choose the correct answer to open the gift.", 600, 425);
  text("3. You can make up to 4 mistakes.", 600, 490);
  text("4. Open all 5 gifts to win!", 600, 555);

  // Countdown on the snow
  textFont("Georgia");
  textStyle(BOLD);
  textSize(20);
  fill(105, 35, 25);
  text("Game starts in " + secondsLeft + " seconds", 600, 805);

  // Start game after 20 seconds
  if (elapsedTime >= instructionDuration) {
    startGame();
  }
}


// START GAME

function startGame() {

  mistakes = 0;
  questionNumber = 0;

  // Close all gifts
  for (let i = 0; i < gifts.length; i++) {
    gifts[i].opened = false;
  }

  createQuestionOrder();

  gameState = "game";
}


// RANDOMIZE QUESTIONS

function createQuestionOrder() {

  questionOrder = [];

  // Add all question numbers
  for (let i = 0; i < questions.length; i++) {
    questionOrder.push(i);
  }

  // Shuffle the questions
  questionOrder = shuffle(questionOrder);

  // Avoid repeating the first question from the previous game
  if (
    questionOrder[0] === previousFirstQuestion &&
    questionOrder.length > 1
  ) {

    let temporary = questionOrder[0];

    questionOrder[0] = questionOrder[1];
    questionOrder[1] = temporary;
  }

  previousFirstQuestion = questionOrder[0];
}


// MAIN GAME SCREEN

function drawGame() {

  drawBackground();

  // Post-it
  image(postit, 950, 70, 230, 300);

  // Text on post-it
  push();

  textFont("Georgia");
  textStyle(BOLD);
  textAlign(CENTER, CENTER);

  fill(100, 50, 30);
  textSize(18);
  text("Choose a\nChristmas Gift!", 1065, 130);

  fill(100,50,30);
  textSize(20);
  text("Mistakes: " + mistakes + " / " + maxMistakes, 1035, 215);

  pop();

  // Gifts
  for (let i = 0; i < gifts.length; i++) {
    gifts[i].display();
  }
}

// QUESTION SCREEN

function drawQuestion() {

  drawBackground();

  // Question panel
  fill(15, 20, 50, 210);
  rect(150, 180, 900, 560, 25);

  textFont("Georgia");
  textStyle(BOLD);
  textSize(35);
  fill(255, 220, 140);
  text("Christmas Trivia", 600, 250);

  textStyle(NORMAL);
  textSize(25);
  fill(255);
  text(currentQuestion.question, 600, 335);

  // Answer buttons
  for (let i = 0; i < currentQuestion.answers.length; i++) {

    let buttonY = 420 + i * 90;

    fill(245, 225, 190);
    stroke(130, 75, 35);
    strokeWeight(2);
    rect(300, buttonY, 600, 65, 15);

    noStroke();
    fill(65, 39, 25);

    textFont("Georgia");
    textStyle(BOLD);
    textSize(22);

    text(
      (i + 1) + ". " + currentQuestion.answers[i],
      600,
      buttonY + 32
    );
  }

  noStroke();
}


// FEEDBACK SCREEN

function drawFeedback() {

  drawBackground();

  fill(15, 20, 50, 220);
  rect(180, 230, 840, 440, 25);

  textFont("Georgia");
  textStyle(BOLD);
  textSize(38);

  if (answerWasCorrect) {
    fill(255, 220, 140);
    text("Correct Answer!", 600, 320);
  }

  else {
    fill(255, 150, 140);
    text("Wrong Answer!", 600, 320);
  }

  textStyle(NORMAL);
  textSize(25);
  fill(255);
  text(feedbackMessage, 600, 400);

  // Show correct answer after a mistake
  if (answerWasCorrect === false) {

    textSize(20);

    text(
      "Correct answer: " +
      currentQuestion.answers[currentQuestion.correct],
      600,
      465
    );
  }

  textSize(20);
  fill(255, 220, 140);
  text("Mistakes: " + mistakes + " / " + maxMistakes, 600, 520);

  drawContinueButton();
}


// CONTINUE BUTTON

function drawContinueButton() {

  fill(245, 225, 190);
  stroke(130, 75, 35);
  strokeWeight(2);
  rect(430, 570, 340, 65, 15);

  noStroke();

  textFont("Georgia");
  textStyle(BOLD);
  textSize(22);
  fill(65, 39, 25);
  text("CONTINUE", 600, 602);
}


// WIN SCREEN

function drawWin() {

  drawBackground();

  fill(15, 20, 50, 210);
  rect(180, 230, 840, 440, 25);

  textFont("Georgia");
  textStyle(BOLD);
  textSize(48);
  fill(255, 220, 140);
  text("Happy Holidays!", 600, 340);

  textStyle(NORMAL);
  textSize(25);
  fill(255);
  text("You opened all 5 gifts!", 600, 415);

  textSize(22);
  fill(255, 220, 140);
  text("You're a Christmas trivia legend!", 600, 475);

  drawRestartButton();
}


// GAME OVER SCREEN

function drawGameOver() {

  drawBackground();

  fill(15, 20, 50, 220);
  rect(180, 230, 840, 440, 25);

  textFont("Georgia");
  textStyle(BOLD);
  textSize(45);
  fill(255, 150, 140);
  text("Game Over!", 600, 340);

  textStyle(NORMAL);
  textSize(25);
  fill(255);
  text("You made 4 mistakes!", 600, 415);

  textSize(22);
  fill(255, 220, 140);
  text("Want to try again?", 600, 475);

  drawRestartButton();
}


// RESTART BUTTON

function drawRestartButton() {

  fill(245, 225, 190);
  stroke(130, 75, 35);
  strokeWeight(2);
  rect(430, 550, 340, 70, 15);

  noStroke();

  textFont("Georgia");
  textStyle(BOLD);
  textSize(22);
  fill(65, 39, 25);
  text("PLAY AGAIN", 600, 585);
}


// MOUSE INTERACTION

function mousePressed() {

  // Select a gift
  if (gameState === "game") {

    for (let i = 0; i < gifts.length; i++) {

      if (
        gifts[i].contains(mouseX, mouseY) &&
        gifts[i].opened === false
      ) {

        selectedGift = gifts[i];

        // Select next random question
        let questionIndex = questionOrder[questionNumber];

        currentQuestion = questions[questionIndex];

        questionNumber++;

        gameState = "question";

        return;
      }
    }
  }


  // Select an answer
  else if (gameState === "question") {

    for (let i = 0; i < currentQuestion.answers.length; i++) {

      let buttonY = 420 + i * 90;

      if (
        mouseX > 300 &&
        mouseX < 900 &&
        mouseY > buttonY &&
        mouseY < buttonY + 65
      ) {

        checkAnswer(i);

        return;
      }
    }
  }


  // Continue after feedback
  else if (gameState === "feedback") {

    if (
      mouseX > 430 &&
      mouseX < 770 &&
      mouseY > 570 &&
      mouseY < 635
    ) {

      if (mistakes >= maxMistakes) {

        gameState = "gameOver";

      }

      else if (allGiftsOpened()) {

        gameState = "win";

      }

      else {

        gameState = "game";

      }
    }
  }


  // Restart after winning or losing
  else if (gameState === "win" || gameState === "gameOver") {

    if (
      mouseX > 430 &&
      mouseX < 770 &&
      mouseY > 550 &&
      mouseY < 620
    ) {

      startGame();

    }
  }
}


// CHECK ANSWER

function checkAnswer(answerIndex) {

  if (answerIndex === currentQuestion.correct) {

    answerWasCorrect = true;

    selectedGift.opened = true;

    feedbackMessage = random(correctMessages);

  }

  else {

    answerWasCorrect = false;

    mistakes++;

    feedbackMessage = random(wrongMessages);

  }

  gameState = "feedback";
}


// CHECK IF ALL GIFTS ARE OPEN

function allGiftsOpened() {

  for (let i = 0; i < gifts.length; i++) {

    if (gifts[i].opened === false) {
      return false;
    }
  }

  return true;
}


// KEYBOARD INTERACTION

function keyPressed() {

  if (keyCode === ENTER && gameState === "welcome") {

    gameState = "instructions";

    instructionStartTime = millis();

    if (!soundtrack.isPlaying()) {
      soundtrack.loop();
    }
  }
}


// GIFT CLASS

class Gift {

  constructor(x, y, w, h, giftColor) {

    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;

    this.giftColor = giftColor || color(200, 40, 50);

    this.opened = false;
  }


  // Display the 3D gift
  display() {

    let boxW = this.w * 0.75;
    let boxH = this.h * 0.55;
    let depth = this.h * 0.18;

    let boxX = this.x + (this.w - boxW) / 2;
    let boxY = this.y + this.h - boxH - depth;

    // Colors
    let frontColor = this.giftColor;

    let sideColor = color(
      red(this.giftColor) * 0.65,
      green(this.giftColor) * 0.65,
      blue(this.giftColor) * 0.65
    );

    let topColor = color(
      red(this.giftColor) * 1.2,
      green(this.giftColor) * 1.2,
      blue(this.giftColor) * 1.2
    );

    let ribbonColor = color(255, 220, 120);


    // Shadow
    noStroke();
    fill(0, 0, 0, 60);

    ellipse(
      boxX + boxW / 2 + depth / 2,
      boxY + boxH + depth + 5,
      boxW * 1.1,
      depth
    );


    // Front face
    fill(frontColor);
    quad(
      boxX,
      boxY + depth,
      boxX + boxW,
      boxY + depth,
      boxX + boxW,
      boxY + boxH + depth,
      boxX,
      boxY + boxH + depth
    );


    // Right side face
    fill(sideColor);
    quad(
      boxX + boxW,
      boxY + depth,
      boxX + boxW + depth,
      boxY,
      boxX + boxW + depth,
      boxY + boxH,
      boxX + boxW,
      boxY + boxH + depth
    );


    // Top face
    if (this.opened === false) {

     fill(topColor);
     quad(
     boxX,
     boxY + depth,
     boxX + boxW,
     boxY + depth,
     boxX + boxW + depth,
     boxY,
     boxX + depth,
     boxY
   );

} else {

  // Inside of the open gift
  fill(80, 35, 35);
  quad(
    boxX,
    boxY + depth,
    boxX + boxW,
    boxY + depth,
    boxX + boxW + depth,
    boxY,
    boxX + depth,
    boxY
  );
}


    // Front ribbon
    if (this.opened === false) {

      fill(ribbonColor);
      rect(
        boxX + boxW * 0.42,
        boxY + depth + 5,
        boxW * 0.16,
        boxH - 5
      );

      // Top ribbon
      quad(
        boxX + boxW * 0.42,
        boxY + depth,
        boxX + boxW * 0.58,
        boxY + depth,
        boxX + depth + boxW * 0.58,
        boxY,
        boxX + depth + boxW * 0.42,
        boxY
      );
    }


    // Lid position
    let lidY = this.opened ? -55 : 0;


    // Lid
    fill(topColor);
    quad(
      boxX - 5,
      boxY + depth - 12 + lidY,
      boxX + boxW + 5,
      boxY + depth - 12 + lidY,
      boxX + boxW + depth + 5,
      boxY - 12 + lidY,
      boxX + depth - 5,
      boxY - 12 + lidY
    );


    // Lid front
    fill(frontColor);
    rect(
      boxX,
      boxY + depth - 12 + lidY,
      boxW,
      12
    );


    // Lid side
    fill(sideColor);
    quad(
      boxX + boxW,
      boxY + depth - 12 + lidY,
      boxX + boxW + depth,
      boxY - 12 + lidY,
      boxX + boxW + depth,
      boxY + lidY,
      boxX + boxW + 5,
      boxY + depth + lidY
    );


    // Bow
    if (this.opened === false) {

      noFill();
      stroke(ribbonColor);
      strokeWeight(5);

      ellipse(
        boxX + boxW * 0.42,
        boxY - 15,
        boxW * 0.22,
        18
      );

      ellipse(
        boxX + boxW * 0.58,
        boxY - 15,
        boxW * 0.22,
        18
      );

      noStroke();
    }


    // Highlight when mouse is over the gift
    if (this.contains(mouseX, mouseY) && this.opened === false) {

      noFill();
      stroke(255, 230, 150);
      strokeWeight(3);

      rect(
        this.x,
        this.y,
        this.w,
        this.h,
        12
      );

      noStroke();
    }


    // Check mark when opened
    if (this.opened === true) {

      textFont("Georgia");
      textStyle(BOLD);
      textSize(40);
      fill(255, 230, 140);

      text(
        "✓",
        this.x + this.w / 2,
        this.y + 30
      );
    }
  }


  // Check if mouse is inside the original hitbox
  contains(px, py) {

    return (
      px > this.x &&
      px < this.x + this.w &&
      py > this.y &&
      py < this.y + this.h
    );
  }
}