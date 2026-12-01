
(function () {
    "use strict";
    console.log("reading js");

    const startGame = document.querySelector("#startgame");
    const game = document.querySelector("#game");
    const roll = document.querySelector("#roll");
    const pass = document.querySelector("#pass");
    const message = game.querySelector("p");
    const dice = document.querySelectorAll(".dice span");
    const scores = document.querySelectorAll(".score");
    const players = document.querySelectorAll(".player");
    const turnPoints = document.querySelectorAll(".turn-points");
    const turns = document.querySelectorAll(".turn");
    const name1 = document.querySelector("#name1");
    const name2 = document.querySelector("#name2");
    const sound = document.querySelector("#sound");

    const pig1 = document.querySelector('#pig1');
    const pig2 = document.querySelector('#pig2');
    const prev1 = document.querySelector('#prev1');
    const next1 = document.querySelector('#next1');
    const prev2 = document.querySelector('#prev2');
    const next2 = document.querySelector('#next2');

    const rollSound = new Audio("sounds/roll.mp3");
    const loseSound = new Audio("sounds/lose.mp3");
    const winSound = new Audio("sounds/win.mp3");

    const gameData = {
        dice: ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"],
        players: ["Player 1", "Player 2"],
        pigs: ['pig1.jpg', 'pig2.jpg', 'pig3.jpg', 'pig4.jpg', 'pig5.jpg', 'pig6.jpg'],
        selectedPigs: [0, 1],
        score: [0, 0],
        turnScore: 0,
        roll1: 0,
        roll2: 0,
        rollSum: 0,
        index: 0,
        gameEnd: 29
    };

    next1.addEventListener('click', function(){
        changePig(0,1);
    });
    prev1.addEventListener('click', function(){
        changePig(0,-1);
    });
    next2.addEventListener('click', function(){
        changePig(1,1);
    });
    prev2.addEventListener('click', function(){
        changePig(1,-1);
    });

    function changePig(player, direction) {
        gameData.selectedPigs[player] += direction;

        if (gameData.selectedPigs[player] >= gameData.pigs.length) {
            gameData.selectedPigs[player] = 0;
        }

        if (gameData.selectedPigs[player] < 0) {
            gameData.selectedPigs[player] = gameData.pigs.length - 1;
        }

        pig1.src = 'images/' + gameData.pigs[gameData.selectedPigs[0]];
        pig2.src = 'images/' + gameData.pigs[gameData.selectedPigs[1]];
    }


    let turnTimer;

    roll.disabled = true;
    pass.disabled = true;

    players[0].classList.remove("active");
    turns[0].textContent = "Waiting";

    message.textContent = "Enter your names to begin!";
    startGame.textContent = "Start Game";

    startGame.addEventListener("click", function () {
        clearTimeout(turnTimer);

        gameData.players[0] = name1.value.trim() || "Player 1";
        gameData.players[1] = name2.value.trim() || "Player 2";

        gameData.index = Math.round(Math.random());
        gameData.score = [0, 0];
        gameData.turnScore = 0;

        name1.disabled = true;
        name2.disabled = true;
        prev1.disabled = true;
        next1.disabled = true;
        prev2.disabled = true;
        next2.disabled = true;

        dice[0].textContent = "⚀";
        dice[1].textContent = "⚀";

        startGame.textContent = "New Game";

        setUpTurn();
    });

    function setUpTurn() {
        gameData.turnScore = 0;

        message.textContent =
            `Roll the dice, ${gameData.players[gameData.index]}!`;

        roll.textContent = "Roll Dice";
        roll.disabled = false;
        pass.disabled = true;

        showCurrentScore();
    }

    roll.addEventListener("click", function () {
        throwDice();
    });

    function throwDice() {
        gameData.roll1 = Math.floor(Math.random() * 6) + 1;
        gameData.roll2 = Math.floor(Math.random() * 6) + 1;

        gameData.rollSum = gameData.roll1 + gameData.roll2;

        dice[0].textContent = gameData.dice[gameData.roll1 - 1];
        dice[1].textContent = gameData.dice[gameData.roll2 - 1];

        if (gameData.rollSum === 2) {
            message.textContent = "Snake eyes! Your entire score is lost!";

            gameData.score[gameData.index] = 0;
            gameData.turnScore = 0;

            playSound(loseSound);
            showCurrentScore();

            roll.disabled = true;
            pass.disabled = true;

            turnTimer = setTimeout(switchPlayer, 2000);

        } else if (gameData.roll1 === 1 || gameData.roll2 === 1) {
            message.textContent = "Oh no! You lost your turn points!";

            gameData.turnScore = 0;

            playSound(loseSound);
            showCurrentScore();

            roll.disabled = true;
            pass.disabled = true;

            turnTimer = setTimeout(switchPlayer, 2000);

        } else {
            if (gameData.roll1 === gameData.roll2) {
                gameData.rollSum += 5;

                message.textContent =
                    `Lucky doubles! You earned ${gameData.rollSum} points!`;

            } else {
                message.textContent =
                    `You earned ${gameData.rollSum} points!`;
            }

            gameData.turnScore += gameData.rollSum;

            roll.textContent = "Roll Again";
            pass.disabled = false;

            playSound(rollSound);
            checkWinningCondition();
        }
    }

    pass.addEventListener("click", function () {
        gameData.score[gameData.index] += gameData.turnScore;
        gameData.turnScore = 0;

        switchPlayer();
    });

    function switchPlayer() {
        if (gameData.index === 0) {
            gameData.index = 1;
        } else {
            gameData.index = 0;
        }

        setUpTurn();
    }

    function checkWinningCondition() {
        if (gameData.score[gameData.index] + gameData.turnScore > gameData.gameEnd) {
            gameData.score[gameData.index] += gameData.turnScore;
            gameData.turnScore = 0;

            showCurrentScore();

            message.textContent =
                `${gameData.players[gameData.index]} wins with ${gameData.score[gameData.index]} points!`;

            roll.disabled = true;
            pass.disabled = true;

            turns[gameData.index].textContent = "Winner!";
            players[gameData.index].classList.add("winner");

            name1.disabled = false;
            name2.disabled = false;
            prev1.disabled = false;
            next1.disabled = false;
            prev2.disabled = false;
            next2.disabled = false;

            startGame.textContent = "Play Again";

            rollSound.pause();
            playSound(winSound);

        } else {
            showCurrentScore();
        }
    }

    function showCurrentScore() {
        for (let i = 0; i < players.length; i++) {
            scores[i].textContent = gameData.score[i];

            players[i].classList.remove("active");
            players[i].classList.remove("winner");

            turnPoints[i].textContent = "Turn Points: 0";
            turns[i].textContent = "Waiting";
        }

        players[gameData.index].classList.add("active");

        turnPoints[gameData.index].textContent =
            `Turn Points: ${gameData.turnScore}`;

        turns[gameData.index].textContent = "Your Turn";
    }

    function playSound(audio) {
        if (!sound.checked) {
            audio.currentTime = 0;
            audio.play();
        }
    }

    sound.addEventListener("change", function () {
        if (sound.checked) {
            rollSound.pause();
            loseSound.pause();
            winSound.pause();
        }
    });

})();
