//avoid fire game -> actually occurs in Earthquakes; will change javascript by removing the reset button (I've been having a hard time with that as well as making the necessary score 10; I adjusted the css and html code quite a lot though; I also changed the javascript numbers a bit)
//Citation: https://github.com/TylerPottsDev/drag-n-drop/blob/master/main.js
const cells = Array.from(document.querySelectorAll(".cell"));

const enemyCells = cells.slice(0, 50);
const playerCells = cells.slice(50);
const scoreDisplay = document.querySelector(".score");
//alert(" cells"+cells.length+ " cells"+enemyCells.length+ " cells"+playerCells.length);
//beginning is fine
let dropCount, speed, score;

reset();

document.addEventListener("keydown", e => {
    if (!dropCount) {
        startGame();
    }

    const player = document.querySelector(".player");

    if (e.key === "ArrowRight" && playerCells.includes(player.parentElement.nextElementSibling)) {
        player.parentElement.nextElementSibling.appendChild(player);
    }

    if (e.key === "ArrowLeft" && playerCells.includes(player.parentElement.previousElementSibling)) {
        player.parentElement.previousElementSibling.appendChild(player);
    }
});


function reset() {
    dropCount = 0;
    speed = 1100;
    score = 0;
    scoreDisplay.innerHTML = "0";
    cells.forEach(cell => cell.innerHTML = "");
    playerCells[1].innerHTML = '<div class="player"></div>';
}


function startGame() {
    reset();
    loop();
}

function loop() {
    let stopGame = false;

    for (let i = enemyCells.length - 1; i >= 0; i--) {
        const cell = enemyCells[i];
        const nextCell = cells[i + 10];
        const enemy = cell.children[0];

        if (!enemy) {
            continue;
        }

        nextCell.appendChild(enemy);

        if (playerCells.includes(nextCell)) {
            if (nextCell.querySelector(".player")) {
                stopGame = true;
            } else {
                score++;
                speed = Math.max(100, speed - 25);
                scoreDisplay.innerHTML = score;
                enemy.remove();
            }
        }
    }

    // Even drop count, add new enemy
    if (dropCount % 2 === 0) {
        const position = Math.floor(Math.random() * 10);

        enemyCells[position].innerHTML = '<div class="enemy"></div>';
    }

    if (stopGame) {
        alert('Your score: ' + score + ". Close this window to play again.");
        reset();
    } else {
        dropCount++;
        setTimeout(loop, speed);
    }
}