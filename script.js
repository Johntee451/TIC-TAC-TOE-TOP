const gridCell = document.querySelectorAll(".gridCell");
const dialogContainer = document.querySelector("#dialogContainer");
const hintContainer = document.querySelector("#hintContainer");
const startGame = document.querySelector("#startGame");
const resetGame = document.querySelector("#resetGame");

const firstPlayer = prompt("First Player Should Enter Username and Marker\nEg: \"Johntee X\"");
const firstPlayerMarker = firstPlayer[firstPlayer.length-1];

const secondPlayer = prompt("Second Player Should Enter Username and Marker\nEg: \"Chicklee O\"");
const secondPlayerMarker = secondPlayer[secondPlayer.length-1];

hintContainer.textContent = `${firstPlayer} ----> "${firstPlayerMarker}"\n\n ${secondPlayer} ----> "${secondPlayerMarker}"`;



const arrayGridCell = Array.from(gridCell);

for (const cell of arrayGridCell) {
    cell.addEventListener("click", function () {
        let cellIndexString = cell.getAttribute("data-index");
        let cellIndexNumber = Number(cellIndexString);
        console.log(cellIndexNumber);
        dialogContainer.textContent = gameControllerModule.placeGameMarker(cellIndexNumber);
        console.log(gameControllerModule.getGameBoardState());
        cell.textContent = gameControllerModule.getGameBoardState()[cellIndexNumber];
    })
}

resetGame.addEventListener("click", function () {
    console.log(gameControllerModule.resetGame());
    dialogContainer.textContent = "Click\n The \"START GAME\" Button\nTo\nStart A New Game";
    for (const cell of arrayGridCell) {
        let cellIndexString = cell.getAttribute("data-index");
        let cellIndexNumber = Number(cellIndexString);
        cell.textContent = gameControllerModule.getGameBoardState()[cellIndexNumber];
    }
})

startGame.addEventListener("click", function () {
    console.log(gameControllerModule.startGame());
    console.log(gameControllerModule.switchPlayer());
    dialogContainer.textContent = gameControllerModule.switchPlayer();
    for (const cell of arrayGridCell) {
        let cellIndexString = cell.getAttribute("data-index");
        let cellIndexNumber = Number(cellIndexString);
        cell.textContent = gameControllerModule.getGameBoardState()[cellIndexNumber];
    }
})





//Game Board Module
const gameBoardModule = (function (){

    let gameBoardArray = ['', '', '', '', '', '', '', '', ''];

    

    const placeMarker = function (position, marker) {
        if (position > 9){
            return("Out of range!\nSelect position from 1-9\n")
        }
        else if (gameBoardArray[position] === "" && marker === firstPlayerMarker) {
            gameBoardArray.splice(position, 1, marker);
            return("Successfull Attempt!\n\n");
        }
        else if (gameBoardArray[position] === "" && marker === secondPlayerMarker) {
            gameBoardArray.splice(position, 1, marker);
            return("Successfull Attempt!\n\n");
        }
        else if(gameBoardArray[position] === firstPlayerMarker || gameBoardArray[position] === secondPlayerMarker){
            return("Failed Attempt!\n\nPosition already filled. Play again\n\n");
        }
    }

    const getBoardState = function () {
        return gameBoardArray;
    }

    const clearBoard = function () {
        return gameBoardArray = ['', '', '', '', '', '', '', '', ''];
    }
    return{placeMarker, getBoardState, clearBoard};
})();

//Create Player Factory Function
function createPlayer(name, marker) {
    const username = `@${name}`;
    return {username, marker};
}

//Game Controller Module
const gameControllerModule = (function (){
    const player1 = createPlayer(firstPlayer, firstPlayerMarker);
    const player2 = createPlayer(secondPlayer, secondPlayerMarker);

    const switchPlayer = function () {

        let arrayX = [];
        let arrayO = [];

        for (let i = 0; i < 9; i++) {
            if (gameBoardModule.getBoardState()[i] === player1.marker) {
                arrayX.push(i);
            }
            else if (gameBoardModule.getBoardState()[i]=== player2.marker) {
                arrayO.push(i);
            }
        }

        let arrayXLength = arrayX.length;
        let arrayOLength = arrayO.length;

        if (arrayXLength === 0 && arrayOLength === 0) {
            let currentPlayer = `${player1.username}'s Turn`;
            return currentPlayer;
        }

        if (arrayXLength > arrayOLength) {
            let currentPlayer = `${player2.username}'s Turn`;
            return currentPlayer;
        }
        else if (arrayXLength < arrayOLength) {
            let currentPlayer = `${player1.username}'s Turn`;
            return currentPlayer;
        }
        else if (arrayXLength === arrayOLength) {
            let currentPlayer = `${player1.username}'s Turn`;
            return currentPlayer;
        }
    }

    const resetGame = function () {
        return gameBoardModule.clearBoard();
    }

    const getGameBoardState = function () {
        return gameBoardModule.getBoardState();
    }

    const startGame = function () {
        return resetGame();
    }

    const placeGameMarker = function (gamePosition) {
        let gameMarker = "";
        if(switchPlayer() === `${player1.username}'s Turn`){
            gameMarker = player1.marker;
            return gameBoardModule.placeMarker(gamePosition, gameMarker) + checkWinDraw();
        }
        else if(switchPlayer() === `${player2.username}'s Turn`){
            gameMarker = player2.marker;
            return gameBoardModule.placeMarker(gamePosition, gameMarker) + checkWinDraw();
        }
    }

    const checkWinDraw = function () {
        if (getGameBoardState()[0] === player1.marker && getGameBoardState()[1] === player1.marker && getGameBoardState()[2] === player1.marker
            || getGameBoardState()[3] === player1.marker && getGameBoardState()[4] === player1.marker && getGameBoardState()[5] === player1.marker
            || getGameBoardState()[6] === player1.marker && getGameBoardState()[7] === player1.marker && getGameBoardState()[8] === player1.marker
            || getGameBoardState()[0] === player1.marker && getGameBoardState()[3] === player1.marker && getGameBoardState()[6] === player1.marker
            || getGameBoardState()[1] === player1.marker && getGameBoardState()[4] === player1.marker && getGameBoardState()[7] === player1.marker
            || getGameBoardState()[2] === player1.marker && getGameBoardState()[5] === player1.marker && getGameBoardState()[8] === player1.marker
            || getGameBoardState()[0] === player1.marker && getGameBoardState()[4] === player1.marker && getGameBoardState()[8] === player1.marker
            || getGameBoardState()[2] === player1.marker && getGameBoardState()[4] === player1.marker && getGameBoardState()[6] === player1.marker
        )
        {
            return `${player1.username} WINS...!!!\n\n`;
        }

        else if (getGameBoardState()[0] === player2.marker && getGameBoardState()[1] === player2.marker && getGameBoardState()[2] === player2.marker
            || getGameBoardState()[3] === player2.marker && getGameBoardState()[4] === player2.marker && getGameBoardState()[5] === player2.marker
            || getGameBoardState()[6] === player2.marker && getGameBoardState()[7] === player2.marker && getGameBoardState()[8] === player2.marker
            || getGameBoardState()[0] === player2.marker && getGameBoardState()[3] === player2.marker && getGameBoardState()[6] === player2.marker
            || getGameBoardState()[1] === player2.marker && getGameBoardState()[4] === player2.marker && getGameBoardState()[7] === player2.marker
            || getGameBoardState()[2] === player2.marker && getGameBoardState()[5] === player2.marker && getGameBoardState()[8] === player2.marker
            || getGameBoardState()[0] === player2.marker && getGameBoardState()[4] === player2.marker && getGameBoardState()[8] === player2.marker
            || getGameBoardState()[2] === player2.marker && getGameBoardState()[4] === player2.marker && getGameBoardState()[6] === player2.marker
        )
        {
            return `${player2.username} WINS...!!!\n\n`;
        }

        else{
            return "NO WINNER...!!!\n\n" + switchPlayer();
        }
    }

    return{player1, player2, resetGame, startGame, switchPlayer, getGameBoardState, placeGameMarker, checkWinDraw}; 
})();