window.addEventListener('DOMContentLoaded', function () {

    var startBtn = document.getElementById('start-button');
    var rockBtn = document.getElementById('rock-button');
    var paperBtn = document.getElementById('paper-button');
    var scissorsBtn = document.getElementById('scissors-button');
    var resetBtn = document.getElementById('reset-button');

    var playerHand = document.getElementById('player-hand');
    var computerHand = document.getElementById('computer-hand');

    var playerScoreDisplay = document.getElementById('player-score');
    var computerScoreDisplay = document.getElementById('computer-score');
    var resultDiv = document.querySelector('.result');

    var playerScore = 0;
    var computerScore = 0;
    var gameStarted = false;

    var images = {
        stone: {
            static: 'assets/Images/stone.png'
        },
        paper: {
            static: 'assets/Images/paper.png'
        },
        scissors: {
            static: 'assets/Images/scissors.png'
        },
        staticHand: {
            player: 'assets/Images/statichand.png',
            computer: 'assets/Images/statichandREV.png'
        }
    };

    var choices = ['stone', 'paper', 'scissors'];

    function enableChoices() {
        rockBtn.disabled = false;
        paperBtn.disabled = false;
        scissorsBtn.disabled = false;
    }

    playerHand.src = images.staticHand.player;
    computerHand.src = images.staticHand.computer;
    resultDiv.textContent = '';

    // Start button
    startBtn.addEventListener('click', function () {
        gameStarted = true;
        startBtn.textContent = 'Enter your choice!';
        resultDiv.textContent = 'Game started : Choose Rock / Paper / Scissors';
        enableChoices();
    });

    function playRound(playerChoice) {
        if (!gameStarted) return;

        playerHand.src = images.staticHand.player;
        computerHand.src = images.staticHand.computer;
        startBtn.textContent = 'Waiting for computer...';
        resultDiv.textContent = 'Computer is choosing...';

        var compIndex = Math.floor(Math.random() * 3);
        var computerChoice = choices[compIndex];

        // Delay to simulate computer thinking
        setTimeout(function () {

            playerHand.src = images[playerChoice].static;
            computerHand.src = images[computerChoice].static;

            var winner = decideWinner(playerChoice, computerChoice);
            if (winner === 'player') {
                playerScore++;
                resultDiv.textContent = '🎉 You win this round! 🎉';
            } else if (winner === 'computer') {
                computerScore++;
                resultDiv.textContent = 'Computer wins this round!';
            } else {
                resultDiv.textContent = "🤝 It's a draw! 🤝";
            }

            playerScoreDisplay.textContent = playerScore;
            computerScoreDisplay.textContent = computerScore;

            startBtn.textContent = 'Play Again';
        }, 1000);
    }

    function decideWinner(p, c) {
        if (p === c) return 'draw';
        if ((p === 'stone' && c === 'scissors') ||
            (p === 'paper' && c === 'stone') ||
            (p === 'scissors' && c === 'paper')) {
            return 'player';
        }
        return 'computer';
    }

    rockBtn.addEventListener('click', function () { playRound('stone'); });
    paperBtn.addEventListener('click', function () { playRound('paper'); });
    scissorsBtn.addEventListener('click', function () { playRound('scissors'); });

    resetBtn.addEventListener('click', function () {
        playerScore = 0;
        computerScore = 0;
        playerScoreDisplay.textContent = playerScore;
        computerScoreDisplay.textContent = computerScore;
        resultDiv.textContent = 'Scores reset. Press Start Game to play';
        playerHand.src = images.staticHand.player;
        computerHand.src = images.staticHand.computer;
        gameStarted = false;
        startBtn.textContent = 'Start Game';
    });
});
