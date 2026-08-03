import { useStoreState, useStoreActions } from 'easy-peasy';

export const useGameStore = () => {
  const state = useStoreState(state => ({
    startValue: state.startValue,
    storePlayerName: state.storePlayerName,
    finalResult: state.finalResult,
    playerScore: state.playerScore,
    computerScore: state.computerScore,
    resultWinner: state.resultWinner,
    currentPlayer: state.currentPlayer
  }));

  const actions = useStoreActions(actions => ({
    resetFunc: actions.resetFunc,
    tryAgain: actions.tryAgain,
    setComputerScore: actions.setComputerScore,
    setPlayerScore: actions.setPlayerScore,
    setFinalResult: actions.setFinalResult,
    setShowResult: actions.setShowResult,
    setShowFinalResult: actions.setShowFinalResult,
    setStartValue: actions.setStartValue,
    setResultWinner: actions.setResultWinner,
    setAllowClickRock: actions.setAllowClickRock,
    setAllowClickPaper: actions.setAllowClickPaper,
    setAllowClickScissor: actions.setAllowClickScissor,
    setClickPaper: actions.setClickPaper,
    setClickRock: actions.setClickRock,
    setClickScissor: actions.setClickScissor,
    setRockSelected: actions.setRockSelected,
    setPaperSelected: actions.setPaperSelected,
    setScissorSelected: actions.setScissorSelected,
    setCurrentPlayer: actions.setCurrentPlayer,
    setCurrentText: actions.setCurrentText
  }));

  return { ...state, ...actions };
};