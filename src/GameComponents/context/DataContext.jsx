import { createContext } from "react";
import { useEffect, useRef } from "react";
import { useGameStore } from "../store/useGameStore";

export const DataContext = createContext({});


export const DataProvider = ({children}) => {
    
  const {
    startValue, storePlayerName, finalResult, playerScore,
    computerScore, resultWinner, currentPlayer, resetFunc, setComputerScore,
    setPlayerScore, setFinalResult, setShowResult, setShowFinalResult,
    setStartValue, setResultWinner, setAllowClickRock, setAllowClickPaper,
    setAllowClickScissor, setClickPaper, setClickRock, setClickScissor,
    setRockSelected, setPaperSelected, setScissorSelected, setCurrentPlayer,
    setCurrentText, tryAgain 
    } = useGameStore();

    const speed1 = 1000;
    const speed4 = 4000;
    const setIntervalRf = useRef(null);
    
  // not allowed to click........................
  const notAllowed = () => {
    setShowResult('Not Allowed!😭 Please Wait...')
    setResultWinner(false);
  };

  // Prevent from multiple click........................
  const alreadySelected = () => {
    setShowResult(`${storePlayerName} Please Wait! You have Already Selected!🙏🙏🙏🙏`);
    setResultWinner(false);
  };

  // setting player selection...........................
  const showRock = () => {
    setRockSelected(true);
    setCurrentPlayer('👊');
    setCurrentText('Rock');

    setClickRock(false);
    setClickPaper(true);
    setClickScissor(true);

    setAllowClickRock(true);
    setAllowClickPaper(false);
    setAllowClickScissor(false);
  };
  const showPaper = () => {
    setPaperSelected(true);
    setCurrentPlayer('✋');
    setCurrentText('Paper');

    setClickPaper(false);
    setClickRock(true);
    setClickScissor(true);

    setAllowClickPaper(true);
    setAllowClickRock(false);
    setAllowClickScissor(false);
  };
  const showScissor = () => {
    setScissorSelected(true);
    setCurrentPlayer('✌');
    setCurrentText('Scissor');

    setClickScissor(false);
    setClickPaper(true);
    setClickRock(true);

    setAllowClickScissor(true);
    setAllowClickPaper(false);
    setAllowClickRock(false);
  };

  // predect the winner
  const predectWinner = () => {
    // computer selection
    const computerChoice = ['👊', '✋', '✌'];
    const computerRandomValue = Math.floor(Math.random()*computerChoice.length);
    let  computerSelection= computerChoice[computerRandomValue];

    if(currentPlayer === computerSelection){
      setShowResult("It's a Draw! Try Again! 😒😒😒");
      setResultWinner(false);
    }
    else if(currentPlayer === "👊" && computerSelection === "✌" || currentPlayer === "✋"
      && computerSelection === "👊" || currentPlayer === "✌" && computerSelection === "✋"
    ) {

      // player winnes
      if(playerScore === 0)
        {
        setShowResult(`${storePlayerName} wins! 🎉🎇`);
        setResultWinner(false);
        };

        if(playerScore === 1){
          setShowResult(`Last Round for ${storePlayerName} to win!`);
          setResultWinner(false);
        };

        if(playerScore === 2){
          setShowFinalResult(true);
          setResultWinner(false);
          setFinalResult(`Final winner is ${storePlayerName} 🎉🎇`);
          setShowResult(`${storePlayerName} wins! 🎉🎇 with score ${playerScore}`);
          setTimeout(() => {
            resetFunc();
          }, speed4);
        };
         
      setPlayerScore(playerScore + 1);

    }
     else {

      // computer winnes
      if(computerScore === 0)
        {
          setShowResult(`Computer wins! 🎉🎇`);
          setResultWinner(false);
        };
        if(computerScore === 1){
          setShowResult(`Last Round for Computer win!`);
          setResultWinner(false);
        };
          if(computerScore === 2){
            setShowFinalResult(true);
            setResultWinner(false);
            setFinalResult(`Final winner is Computer 🎉🎇`);
            setShowResult(`Computer wins! 🎉🎇 with score ${computerScore}`);
            setTimeout(() => {
              resetFunc();
            }, speed4);
          };

      setComputerScore(computerScore + 1);
    }
  }

  // start the game containing time Interval
const startGame = () => {

  // time interval
  setStartValue(5);
  clearInterval(setIntervalRf.current);
  let count = 5;
  setIntervalRf.current = setInterval(() => {
    count --;
    setStartValue(count); 
    
    if(count <= 0){
      clearInterval(setIntervalRf.current);
    };
      }, speed1);
  return () => clearInterval(setIntervalRf.current);
};

// UseEffect for the startValue.................
useEffect(() => {
  if(startValue === 0) {
    setStartValue(5);
    clearInterval(setIntervalRf.current);
    predectWinner();

    setTimeout(() => {
      tryAgain();
    }, speed4);

   setTimeout(() => {
     if(finalResult !== ''){
      resetFunc();
    };
   }, speed4);
  };
},[startValue, finalResult]);

// useEffect for the footer result resetting.........
useEffect(() => {
  if(!resultWinner){
    setTimeout(() => {
      setShowResult('');
      setResultWinner(true);
    }, speed4);
    return;
  }
},[resultWinner]);

// reset 
const resetInterval = () => {
  clearInterval(setIntervalRf.current);
};

    return (
        <DataContext.Provider value={{
            resetInterval,
            showRock,
            showPaper,
            showScissor,
            startGame,
            notAllowed,
            alreadySelected
        }}>
            {children}
        </DataContext.Provider>
    )
}

export default DataProvider