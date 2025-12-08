let currentPrediction = null; 
let winCount = 0;
let lossCount = 0;

let coin = document.querySelector(".coin");
let resultMessage = document.getElementById("result-message");
let resetButton = document.getElementById("reset-button");
let tossSound = document.getElementById("toss-sound");

function setPrediction(side) {
    currentPrediction = side;
    document.getElementById("current-prediction").innerHTML = `Your current prediction: ${side}`;

    document.getElementById('bet-heads').classList.remove('selected-bet');
    document.getElementById('bet-tails').classList.remove('selected-bet');
    document.getElementById(`bet-${side.toLowerCase()}`).classList.add('selected-bet');

    resultMessage.textContent = 'Prediction set! Click the coin to toss!';
}

function tossCoin() {
    if (!currentPrediction) {
        resultMessage.textContent = '🚫 Please select Heads or Tails first!';
        return; 
    }

    tossSound.currentTime = 0; 
    tossSound.play();

    coin.classList.remove('final-heads', 'final-tails');
    coin.style.pointerEvents = 'none';
    resultMessage.textContent = 'Flipping...';
    resetButton.style.display = 'none';

    let i = Math.floor(Math.random() * 2);
    let tossResult = (i === 0) ? 'Heads' : 'Tails';

    setTimeout(function(){
        if(i === 0){
           
            coin.classList.add('final-tails');
        } else {
            coin.classList.add('final-heads'); 
        }
        
        setTimeout(showResult, 1500, tossResult); 
    }, 100); 
}

function showResult(result) {
    let isWin = (result === currentPrediction);
    
    if (isWin) {
        winCount++;
        resultMessage.textContent = `✅ WIN! The coin landed on: ${result}!`;
    } else {
        lossCount++;
        resultMessage.textContent = `❌ LOSS. The coin landed on: ${result}.`;
    }
    
    updateScorecard();

    resetButton.style.display = 'block';
    coin.style.pointerEvents = 'auto';
    currentPrediction = null; 
    document.getElementById("current-prediction").innerHTML = 'Your current prediction: None';
    document.getElementById('bet-heads').classList.remove('selected-bet');
    document.getElementById('bet-tails').classList.remove('selected-bet');
}

function updateScorecard() {
    let totalTosses = winCount + lossCount;
    let accuracy = (totalTosses === 0) ? 0 : Math.round((winCount / totalTosses) * 100);

    document.getElementById("win-count").textContent = winCount;
    document.getElementById("loss-count").textContent = lossCount;
    document.getElementById("accuracy").textContent = `${accuracy}%`;
}

function resetCoin(){
    coin.classList.remove('final-heads', 'final-tails');
    resultMessage.textContent = 'Select your prediction and click the coin to toss!';
    resetButton.style.display = 'none';
}