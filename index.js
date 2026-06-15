// Element -------------------------------------------------------------------------------------------------------



const nameInput = document.querySelector("#nameInput");
const playerName = document.querySelector("#playerName");
const menu_screen = document.querySelector("#menu-screen");
const startButton = document.querySelector("#startButton");
const warningDiv = document.querySelector("#warningDiv");
const game_screen = document.querySelector("#game-screen");
const elapsedTime = document.querySelector("#elapsedTime");
const clearTime = document.querySelector("#clearTime");
const leaderBoard_str = document.querySelector("#leaderBoard-str");
const leaderBoard = document.querySelector("#leaderBoard");
const ruleButton = document.querySelector("#ruleButton");
const rule_screen = document.querySelector("#rule-screen");
const backToMenu = document.querySelector("#backToMenu");
const easyButton = document.querySelector("#easy");
const hardButton = document.querySelector("#hard");
const clear_screen = document.querySelector("#clear-screen")
const goMenuButton = document.querySelector("#goMenu");
const divBoard = document.querySelector("#divBoard");



// Data process ---------------------------------------------------------------------------------------------------


//// addEventListener


// open the rule page
ruleButton.addEventListener("click", () => {
    menu_screen.style.display = "none";
    rule_screen.style.display = "block";
})

// go back to menu page from the rule page
backToMenu.addEventListener("click", () => {
    menu_screen.style.display = "block";
    rule_screen.style.display = "none";
})

// setDifficulty = false;
// difficulty = 0;

// start game
startButton.addEventListener("click", () => {

    const name = nameInput.value;
    if(!setDifficulty || name === "") // cannot start the game as the difficulty is not set or nameInput is empty
    {
        warningDiv.style.display = "block";
    }
    else
    {
        menu_screen.style.display = "none";
        game_screen.style.display = "flex";
        playerName.innerHTML = name;
        startTimer();
    }

    makeBoard();
})

// go back to menu page after clear the game
goMenuButton.addEventListener("click", () => {
    clear_screen.style.display = "none";
    game_screen.style.display = "none";
    warningDiv.style.display = "none";
    menu_screen.style.display = "block";
    elapsedTime.innerHTML = "00:00";　
    nameInput.value = "" // reset nameInput
    nameInput.innerHTML = "";
    setDifficulty = false;// reset the difficulty
    difficulty = 0;
    changeButtonColor();
})


// change the difficulty. 
// difficulty = 0:neither, 1:easy, 2:hard
// setDifficulty = false: we cannot start the game
setDifficulty = false;
difficulty = 0;

easyButton.addEventListener("click", () => {
    difficulty = 1;
    setDifficulty = true;
    changeButtonColor();
})

hardButton.addEventListener("click", () => {
    difficulty = 2;
    setDifficulty = true;
    changeButtonColor();
})

// put and change the rail
divBoard.addEventListener("click", (e) => {

    if(e.target.matches("img"))
    {
        tile = gameBoard[e.target.dataset.i][e.target.dataset.j];

        if(tile.TILE === TILE.BRIDGE) // if tile is bridge
        {
            e.target.src = "pics/tiles/bridge_rail.png" // we only can put the straight
            tile.RAIL = RAIL.STRAIGHT;

            // store RAILDIRECTION
            if(tile.DIRECT === DIRECT.UP || tile.DIRECT === RAIL.DOWN)
            {
                tile.RAILDIRECT = RAILDIRECT.STRAIGHTUPDOWN;
            }
            else
            {
                tile.RAILDIRECT = RAILDIRECT.STRAIGHTRIGHTLEFT;
            }

        }
        else if(tile.TILE === TILE.MOUNTAIN) // if tile is mountain
        {
            e.target.src = "pics/tiles/mountain_rail.png" // we only can put the curve
            tile.RAIL = RAIL.CURVE; 

            // store RAILDIRECTION
            if(tile.DIRECT === DIRECT.UP)
            {
                tile.RAILDIRECT = RAILDIRECT.CURVERAILUP;
            }
            else if(tile.DIRECT === DIRECT.RIGHT)
            {
                tile.RAILDIRECT = RAILDIRECT.CURVERAILRIGHT;
            }
            else if(tile.DIRECT === DIRECT.DOWN)
            {
                tile.RAILDIRECT = RAILDIRECT.CURVERAILDOWN;
            }
            else
            {
                tile.RAILDIRECT = RAILDIRECT.CURVERAILLEFT;
            }
        }
        else if(tile.TILE === TILE.PUDDLE) // if tile is puddle
        {
            // do nothing
        }
        else // if it's normal
        {           
            // reset direction
            tile.DIRECT = DIRECT.UP; 
            e.target.style.transform = "rotate(0deg)" 

            if(tile.RAIL === RAIL.STRAIGHT)
            {
                e.target.src = "pics/tiles/curve_rail.png"
                tile.RAIL = RAIL.CURVE;
                tile.RAILDIRECT = RAILDIRECT.CURVERAILUP;
            }
            else
            {
                e.target.src = "pics/tiles/straight_rail.png"
                tile.RAIL = RAIL.STRAIGHT;
                tile.RAILDIRECT = RAILDIRECT.STRAIGHTUPDOWN;
            }
        }

        isClear();
        
        if(isClear())
        {
            resetGameBoard();
            stopTimer();
            const clearPlayer = {
                name: nameInput.value,
                time: elapsedSeconds
            };
        
            if(difficulty === 1) // if it's easy mode
            {
                easyPlayers.push(clearPlayer);
            }
            else // if it's hard mode
            {
                hardPlayers.push(clearPlayer);
            }
            updateLeaderBoard();
            clear_screen.style.display = "block"
        }
    }
})

// rotate the rail
divBoard.addEventListener("contextmenu", (e) => {

    e.preventDefault();
    
    if(e.target.matches("img"))
    {
        tile = gameBoard[e.target.dataset.i][e.target.dataset.j];

        if(tile.TILE === TILE.MOUNTAIN || tile.TILE === TILE.BRIDGE || tile.TILE === TILE.PUDDLE) // if mountain, bridge or puddle
        {
            // do nothing
        }
        else // if normal
        {
            if(tile.DIRECT === DIRECT.UP)
            {
                e.target.style.transform = `rotate(90deg)`;
                tile.DIRECT = DIRECT.RIGHT;
                if(tile.RAIL === RAIL.STRAIGHT)
                {
                    tile.RAILDIRECT = RAILDIRECT.STRAIGHTRIGHTLEFT;
                }
                else
                {
                    tile.RAILDIRECT = RAILDIRECT.CURVERAILRIGHT;
                }
            }
            else if(tile.DIRECT === DIRECT.RIGHT)
            {
                e.target.style.transform = `rotate(180deg)`;
                tile.DIRECT = DIRECT.DOWN;
                if(tile.RAIL === RAIL.STRAIGHT)
                {
                    tile.RAILDIRECT = RAILDIRECT.STRAIGHTUPDOWN;
                }
                else
                {
                    tile.RAILDIRECT = RAILDIRECT.CURVERAILDOWN;
                }
    
            }
            else if(tile.DIRECT === DIRECT.DOWN)
            {
                e.target.style.transform = `rotate(270deg)`;
                tile.DIRECT = DIRECT.LEFT;
                if(tile.RAIL === RAIL.STRAIGHT)
                {
                    tile.RAILDIRECT = RAILDIRECT.STRAIGHTRIGHTLEFT;
                }
                else
                {
                    tile.RAILDIRECT = RAILDIRECT.CURVERAILLEFT;
                }
    
            }
            else
            {
                e.target.style.transform = `rotate(360deg)`;
                tile.DIRECT = DIRECT.UP;
                if(tile.RAIL === RAIL.STRAIGHT)
                {
                    tile.RAILDIRECT = RAILDIRECT.STRAIGHTUPDOWN;
                }
                else
                {
                    tile.RAILDIRECT = RAILDIRECT.CURVERAILUP;
                }
    
            }
        }


        isClear();

        if(isClear())
        {
            resetGameBoard();
            stopTimer();

            const clearPlayer = {
                name: nameInput.value,
                time: elapsedSeconds
            };
        
            if(difficulty === 1) // if it's easy mode
            {
                easyPlayers.push(clearPlayer);
            }
            else // if it's hard mode
            {
                hardPlayers.push(clearPlayer);
            }
            updateLeaderBoard();

            clear_screen.style.display = "block"
        }
    }
})

// get the data from storage
document.addEventListener("DOMContentLoaded", () => {
    
    const storedEasyPlayers = JSON.parse(localStorage.getItem('easyLeaderboard'));
    const storedHardPlayers = JSON.parse(localStorage.getItem('hardLeaderboard'));

    // get the data from local strage if there is
    if (storedEasyPlayers) 
    {
        easyPlayers = storedEasyPlayers;
    }

    if (storedHardPlayers) 
    {
        hardPlayers = storedHardPlayers;
    }

    updateLeaderBoard();
});







////functions


function getRandomBoard()
{
    let randomNum = Math.floor(Math.random() * 5) + 1;

    divBoard.innerHTML = ""; // delete previous game board

    if(difficulty == 1) // easy mode
    {
        boardSize = 5;

        switch (randomNum) 
        {
            case 1:
                gameBoard = e1;
                gameBoardNum = e1;
                initialGameBoard = JSON.parse(JSON.stringify(e1));
                break;
            case 2:
                gameBoard = e2;
                gameBoardNum = e2;
                initialGameBoard = JSON.parse(JSON.stringify(e2));
                break;
            case 3:
                gameBoard = e3;
                gameBoardNum = e3;
                initialGameBoard = JSON.parse(JSON.stringify(e3));
                break;
            case 4:
                gameBoard = e4;
                gameBoardNum = e4;
                initialGameBoard = JSON.parse(JSON.stringify(e4));
                break;    
            default: // if ramdomNum = 5
                gameBoard = e5;
                gameBoardNum = e5;
                initialGameBoard = JSON.parse(JSON.stringify(e5));
                break;
        }
    }
    else // hard mode
    {
        boardSize = 7;

        switch (randomNum) 
        {
            case 1:
                gameBoard = h1;
                gameBoardNum = h1;
                initialGameBoard = JSON.parse(JSON.stringify(h1));
                break;
            case 2:
                gameBoard = h2;
                gameBoardNum = h2;
                initialGameBoard = JSON.parse(JSON.stringify(h2));
                break;
            case 3:
                gameBoard = h3;
                gameBoardNum = h3;
                initialGameBoard = JSON.parse(JSON.stringify(h3));
                break;
            case 4:
                gameBoard = h4;
                gameBoardNum = h4;
                initialGameBoard = JSON.parse(JSON.stringify(h4));
                break;    
            default: // if ramdomNum = 5
                gameBoard = h5;
                gameBoardNum = h5;
                initialGameBoard = JSON.parse(JSON.stringify(h5));
                break;
        }
    }
}

function makeBoard()
{
    getRandomBoard();
    const SIZE = 700;
    divBoard.style.width = SIZE + "px" // size of the board
    divBoard.style.height = SIZE + "px"

    gameBoard.forEach((row, i) => {
        const divRow = document.createElement("div");

        row.forEach((tile, j) => {

            const imgTile = document.createElement("img");

            
            imgTile.style.width = SIZE / boardSize + "px"  //size of the tile
            imgTile.style.height = SIZE / boardSize + "px"
            
            imgTile.dataset.i=i; // row index of the tile
            imgTile.dataset.j=j; // column index of the tile

            if(tile.TILE === TILE.EMPTY)
            {
                imgTile.src = "pics/tiles/empty.png"
            }
            else if(tile.TILE === TILE.BRIDGE)
            {
                imgTile.src = "pics/tiles/bridge.png"
                imgTile.style.transform = `rotate(${tile.DIRECT}deg)`
            }
            else if(tile.TILE === TILE.MOUNTAIN)
            {
                imgTile.src = "pics/tiles/mountain.png"
                imgTile.style.transform = `rotate(${tile.DIRECT}deg)`
            }
            else
            {
                imgTile.src = "pics/tiles/oasis.png"
            }

            divRow.appendChild(imgTile);
        })

        divBoard.appendChild(divRow);
    })
}


function startTimer() 
{
    elapsedSeconds = 0;

    timer = setInterval(() => {

        elapsedSeconds++; 
        const minutes = Math.floor(elapsedSeconds / 60);
        const seconds = elapsedSeconds % 60;

        // display 00:00 like this
        elapsedTime.innerHTML = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
}



function stopTimer() 
{   
    clearInterval(timer); //stop the timer
    clearTime.innerHTML = elapsedTime.innerHTML;
}


// count a tile (without puddle)
function countTile()
{
    numberOfTile = 0;

    for(i = 0; i < gameBoard.length; i++)
    {
        for(j = 0; j < gameBoard[0].length; j++) // gameBoard[0].length can be constant number or gameBoard.length
        {
            tile = gameBoard[i][j];

            if(tile.TILE != TILE.PUDDLE)
            {
                numberOfTile++;
            }

        }
    }
    return numberOfTile;
}

function getStartTileInd()
{

    const allDivRows = divBoard.querySelectorAll("div");

    startRowInd = 0;
    startColumnInd = 0;
    findStartTile = false;
    // get the index of the starting tile
    for(k = 0; k < boardSize; k++)
    {
        const row = allDivRows[k].querySelectorAll("img");
        if(!findStartTile)
        {
            for(l = 0; l < boardSize; l++)
            {
                tile = row[l];
                tileData = gameBoard[tile.dataset.i][tile.dataset.j];
                if(tileData.TILE != TILE.PUDDLE)
                {
                    startRowInd = tile.dataset.i;
                    startColumnInd = tile.dataset.j;
                    findStartTile = true;
                    break;
                }
            }
        }
    }
}


function isClear()
{
    getStartTileInd();

    currentRowInd = startRowInd;
    currentColumnInd = startColumnInd;
    previousRail = 5;
    finish = false;
    countOfTile = 0;

    //check if it's clear or not
    while(!finish)
    {
                                                                                        
        if (currentRowInd < 0 || currentRowInd >= gameBoard.length || currentColumnInd < 0 || currentColumnInd >= gameBoard[0].length) // the index is out of the board
        {
            return false;
        }

        currentTile = gameBoard[currentRowInd][currentColumnInd];

        // clear the game
        if(previousRail != 5 && startRowInd == currentRowInd && startColumnInd == currentColumnInd && countTile() == countOfTile)
        {
            return true;
        }
        else if(previousRail != 5 && startRowInd == currentRowInd && startColumnInd == currentColumnInd) // the board hasn't been filled yet 
        {
            return false;
        }
        else
        {                                         //k  k  k  k
            for(k = 0; k < 4; k++) // RRAILDIRECT: [1, 1, 0, 0]
            {
                
                if(previousRail === 5) // this is for starting tile
                {
                    if(currentTile.RAILDIRECT[k] === 0　|| previousRail === k) // RAILDIRECT: [0, 1, 0, 1] skip 0
                    {
                        // do nothing
                    }
                    else if(currentTile.RAILDIRECT[k] === 1 && k === 0 && previousRail !== k)
                    {
                        currentRowInd--; // move up
                        previousRail = 2;
                        countOfTile++;
                        break;
                    }
                    else if(currentTile.RAILDIRECT[k] === 1 && k === 1 && previousRail !== k)
                    {
                        currentColumnInd++; // move right
                        previousRail = 3;
                        countOfTile++;
                        break;
                    }
                    else if(currentTile.RAILDIRECT[k] === 1 && k === 2 && previousRail !== k)
                    {
                        currentRowInd++; // move down
                        previousRail = 0;
                        countOfTile++;
                        break;
                    }
                    else if(currentTile.RAILDIRECT[k] === 1 && k === 3 && previousRail !== k)
                    {
                        currentColumnInd--; // move left
                        previousRail = 1;
                        countOfTile++;
                        break;
                    }
                    else // there is no rail
                    {
                        return false;
                    }
                }
                else
                {
                    if(currentTile.RAILDIRECT[k] === 0　|| previousRail === k) // RAILDIRECT: [0, 1, 0, 1] <- skip 0
                    {
                        // do nothing
                    }
                    else if(currentTile.RAILDIRECT[k] === 1 && k === 0 && previousRail !== k && currentTile.RAILDIRECT[previousRail] === 1)
                    {
                        currentRowInd--; // move up
                        previousRail = 2;
                        countOfTile++;
                        break;
                    }
                    else if(currentTile.RAILDIRECT[k] === 1 && k === 1 && previousRail !== k && currentTile.RAILDIRECT[previousRail] === 1)
                    {
                        currentColumnInd++; // move right
                        previousRail = 3;
                        countOfTile++;
                        break;
                    }
                    else if(currentTile.RAILDIRECT[k] === 1 && k === 2 && previousRail !== k && currentTile.RAILDIRECT[previousRail] === 1)
                    {
                        currentRowInd++; // move down
                        previousRail = 0;
                        countOfTile++;
                        break;
                    }
                    else if(currentTile.RAILDIRECT[k] === 1 && k === 3 && previousRail !== k && currentTile.RAILDIRECT[previousRail] === 1)
                    {
                        currentColumnInd--; // move left
                        previousRail = 1;
                        countOfTile++;
                        break;
                    }
                    else // there is no rail
                    {
                        return false;
                    }
                }
            }
        }
    }
}


function resetGameBoard() 
{

    switch(gameBoardNum)
    {
        case e1:
            e1 = initialGameBoard;
            break;
        case e2:
            e2 = initialGameBoard;
            break;            
        case e3:
            e3 = initialGameBoard;
            break;
        case e4:
            e4 = initialGameBoard;
            break;
        case e5:
            e5 = initialGameBoard;
            break;            
        case h1:
            h1 = initialGameBoard;
            break;
        case h2:
            h2 = initialGameBoard;
            break;            
        case h3:
            h3 = initialGameBoard;
            break;
        case h4:
            h4 = initialGameBoard;
            break;
        default:
            h5 = initialGameBoard;
            break;            
     
    }

}


function updateLeaderBoard() 
{
    leaderBoard.innerHTML = ""; 
    topPlayers = []; // top 5 players

    if(difficulty === 1)
    {
        // sort by clear time
        easyPlayers.sort((a, b) => a.time - b.time);
        //take the first 5 players
        topPlayers = easyPlayers.slice(0, 5);
    }
    else
    {
        hardPlayers.sort((a, b) => a.time - b.time);
        topPlayers = hardPlayers.slice(0, 5);
    }



    topPlayers.forEach((player, index) => {

        const clearPlayerDiv = document.createElement("div");
        clearPlayerDiv.className = "leaderBoard-str";

        const rank = document.createElement("div");
        rank.innerHTML = index + 1;
        const playerName = document.createElement("div");
        playerName.innerHTML = player.name; 
        const clearTime = document.createElement("div");
        clearTime.innerHTML = `${Math.floor(player.time / 60)}:${String(player.time % 60).padStart(2, '0')}`;

        clearPlayerDiv.appendChild(rank);
        clearPlayerDiv.appendChild(playerName);
        clearPlayerDiv.appendChild(clearTime);

        leaderBoard.appendChild(clearPlayerDiv);
    });

    // store the data to localStorage
    localStorage.setItem('easyLeaderboard', JSON.stringify(easyPlayers));
    localStorage.setItem('hardLeaderboard', JSON.stringify(hardPlayers));
}


// when you press the difficulty button, the color of bottun will be changed
function changeButtonColor()
{
    if(difficulty === 1)
    {
        easyButton.style.background = "#dce8d7";
        easyButton.style.color = "black";
        hardButton.style.background = "white";
        hardButton.style.color = "#bdd0a4";
    }
    else if(difficulty === 2)
    {
        easyButton.style.background = "white";
        easyButton.style.color = "#bdd0a4";
        hardButton.style.background = "#dce8d7";
        hardButton.style.color = "black";
    }
    else
    {
        easyButton.style.background = "white";
        easyButton.style.color = "#bdd0a4";
        hardButton.style.background = "white";
        hardButton.style.color = "#bdd0a4";
    }
}
