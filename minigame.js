export function initMinigame() {
    const startRechargeButton = document.getElementById('start-minigame');
    const minigameOverlay = document.getElementById('minigame-overlay');
    const closeMinigameButton = document.getElementById('close-minigame');
    const beginGameButton = document.getElementById('begin-game-button');
    const target = document.getElementById('nice-guy-target');
    const scoreDisplay = document.getElementById('minigame-score');
    const timerDisplay = document.getElementById('minigame-timer');
    const minigameArea = document.getElementById('minigame-area');

    let score = 0;
    let timeLeft = 15;
    let gameActive = false;
    let timerInterval = null;

    startRechargeButton.addEventListener('click', () => {
        minigameOverlay.style.display = 'flex';
        resetGame();
    });

    closeMinigameButton.addEventListener('click', () => {
        minigameOverlay.style.display = 'none';
        endGame(false);
    });

    beginGameButton.addEventListener('click', () => {
        if (!gameActive) {
            startGame();
        }
    });

    target.addEventListener('mousedown', (e) => {
        if (gameActive) {
            score++;
            scoreDisplay.textContent = score;
            moveTarget();
            if (score >= 15) {
                endGame(true);
            }
        }
    });

    function resetGame() {
        score = 0;
        timeLeft = 15;
        gameActive = false;
        scoreDisplay.textContent = score;
        timerDisplay.textContent = timeLeft;
        target.style.display = 'none';
        beginGameButton.style.display = 'block';
        clearInterval(timerInterval);
    }

    function startGame() {
        gameActive = true;
        score = 0;
        timeLeft = 15;
        scoreDisplay.textContent = score;
        timerDisplay.textContent = timeLeft;
        target.style.display = 'flex';
        beginGameButton.style.display = 'none';
        moveTarget();

        timerInterval = setInterval(() => {
            timeLeft--;
            timerDisplay.textContent = timeLeft;
            if (timeLeft <= 0) {
                endGame(false);
            }
        }, 1000);
    }

    function moveTarget() {
        const areaWidth = minigameArea.clientWidth;
        const areaHeight = minigameArea.clientHeight;
        const targetWidth = target.clientWidth;
        const targetHeight = target.clientHeight;

        const maxX = areaWidth - targetWidth;
        const maxY = areaHeight - targetHeight;

        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);

        target.style.left = `${randomX}px`;
        target.style.top = `${randomY}px`;
    }

    function endGame(victory) {
        gameActive = false;
        clearInterval(timerInterval);
        target.style.display = 'none';

        if (victory) {
            let count = parseInt(localStorage.getItem('iactuallywilldoit_usage') || '0', 10);
            count = Math.max(0, count - 1);
            localStorage.setItem('iactuallywilldoit_usage', count.toString());
            alert(`Victory! You've bullied 'The Nice Guy' enough to restore one use of the forbidden code. (${count}/5 used)`);
            minigameOverlay.style.display = 'none';
            // Refresh Vault message if visible
            const vaultMessageDiv = document.getElementById('vault-message');
            const rechargeSection = document.getElementById('recharge-section');
            if (vaultMessageDiv) vaultMessageDiv.textContent = `One use restored! (${count}/5 used)`;
            if (rechargeSection && count < 5) rechargeSection.style.display = 'none';
        } else if (timeLeft <= 0) {
            alert("Time's up! 'The Nice Guy' escaped your clutches. Try again to earn a recharge.");
            resetGame();
        }
    }
}