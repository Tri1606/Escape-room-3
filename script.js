var typingSound = document.getElementById("typingSound");
var paperSound = document.getElementById("paperSound");
var scrollSound = document.getElementById("scrollSound");
var gruntingSound = document.getElementById("gruntingSound");
var jumpscareSound = document.getElementById("jumpscareSound");
var backgroundMusic = document.getElementById("backgroundMusic");

var gameStarted = false;

// PLAY SOUNDS
function playSound(sound) {
  sound.currentTime = 0;
  sound.play().catch(function () {});
}

function stopSound(sound) {
  sound.pause();
  sound.currentTime = 0;
}

// INTRO MESSAGE
var introMessage =
  "YOU fell asleep in a class that belonged to me in the past... Not moving until you find and solve something...";

var introCharacter = 0;
var introTyping;

function startIntro() {
  var textElement = document.getElementById("introText");

  clearInterval(introTyping);
  stopSound(typingSound);

  textElement.textContent = "";
  introCharacter = 0;

  introTyping = setInterval(function () {
    textElement.textContent += introMessage.charAt(introCharacter);

    introCharacter++;

    if (introCharacter >= introMessage.length) {
      clearInterval(introTyping);
    }
  }, 45);
}

// START ESCAPE ROOM
function startEscapeRoom() {
  if (gameStarted) return;

  gameStarted = true;

  clearInterval(introTyping);
  stopSound(typingSound);

  backgroundMusic.volume = 0.35;
  backgroundMusic.loop = true;
  backgroundMusic.currentTime = 0;

  backgroundMusic.play().catch(function () {
    console.log("Background music could not play.");
  });

  document.getElementById("introScreen").style.display = "none";
  document.body.classList.remove("intro-active");
}

// Start intro when page loads
window.addEventListener("load", function () {
  startIntro();
});

// CAUGHT SCREEN
function showCaughtScreen() {
  stopSound(backgroundMusic);

  var screen = document.getElementById("caughtScreen");

  screen.style.display = "flex";

  requestAnimationFrame(function () {
    screen.classList.add("show-image");
  });

  setTimeout(function () {
    screen.classList.add("show-text");
  }, 3000);
}

// TIPS MODAL
function showModal() {
  playSound(paperSound);

  document.getElementById("myModal").style.display = "flex";
}

function hideModal() {
  document.getElementById("myModal").style.display = "none";
}

// SCROLL MODAL
function showModal2() {
  playSound(scrollSound);

  document.getElementById("myModal2").style.display = "flex";
}

function hideModal2() {
  document.getElementById("myModal2").style.display = "none";
}

// CD MODAL
var puzzleSolved = false;

function showModal3() {
  playSound(paperSound);

  document.getElementById("myModal3").style.display = "flex";

  if (!puzzleSolved) {
    document.querySelectorAll(".number-input").forEach(function (input) {
      input.value = "";
    });

    document.getElementById("cdCongratulations").style.display = "none";
  }
}

function hideModal3() {
  document.getElementById("myModal3").style.display = "none";
}

// CHECK CD NUMBERS
function decodeNumber(input, index) {
  var value = input.value;

  if (
    value !== "" &&
    (!Number.isInteger(Number(value)) ||
      Number(value) < 1 ||
      Number(value) > 26)
  ) {
    input.value = "";
  }

  checkCDAnswer();
}

function checkCDAnswer() {
  var inputs = document.querySelectorAll(".number-input");
  var answer = "";

  inputs.forEach(function (input) {
    var number = Number(input.value);

    if (
      input.value === "" ||
      !Number.isInteger(number) ||
      number < 1 ||
      number > 26
    ) {
      answer += "?";
    } else {
      answer += String.fromCharCode(64 + number);
    }
  });

  if (answer === "UCLA") {
    puzzleSolved = true;

    document.getElementById("cdCongratulations").style.display = "block";

    setTimeout(function () {
      window.location.href = window.SmartPassTimer.withTime(
        "https://83kyvt.csb.app/"
      );
    }, 1000);
  } else {
    puzzleSolved = false;

    document.getElementById("cdCongratulations").style.display = "none";
  }
}

// DONALD WARNING
var warningStage = 0;

var warningMessages = [
  "Nice try. You're not slick, kid.",
  "Go back and solve that puzzle or there will be consequences.",
];

// ARROW CLICK
function handleArrowClick() {
  // Reveal CD, Tips, and Scroll
  document.body.classList.add("objects-unlocked");

  // Play jumpscare and grunting together
  playSound(jumpscareSound);
  playSound(gruntingSound);

  if (puzzleSolved) {
    stopSound(backgroundMusic);

    document.getElementById("blackScreen").style.display = "block";

    return;
  }

  warningStage = 0;

  document.getElementById("donaldWarning").style.display = "flex";

  document.getElementById("dialogueText").textContent =
    warningMessages[warningStage];
}

// DONALD DIALOGUE
function advanceWarning() {
  if (warningStage === 0) {
    warningStage = 1;

    document.getElementById("dialogueText").textContent =
      warningMessages[warningStage];

    return;
  }

  closeWarning();
}

function closeWarning() {
  document.getElementById("donaldWarning").style.display = "none";

  document.getElementById("dialogueText").textContent = "";

  warningStage = 0;
}
