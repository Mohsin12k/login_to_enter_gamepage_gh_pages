import { action } from 'easy-peasy';

export default {
    startValue : 5,
    currentPlayer: '',
    currentText: '',
    playerName: '',
    storePlayerName: '',
    playerScore: 0,
    computerScore: 0,
    finalResult: '',
    showResult: '',
    ///////////////////

    showFinalResult: false,
    resultWinner: true,
    allowClickRock: true,  
    allowClickPaper: true,
    allowClickScissor: true,  
    clickRock: true,
    clickPaper: true,
    clickScissor: true,
    rockSelected: false,
    paperSelected: false,
    scissorSelected: false,

    //////////////////////////////

    setStartValue: action((state, payload) => {
        state.startValue = payload;
    }),

    setCurrentPlayer: action((state, payload) => {
        state.currentPlayer = payload;
    }),

    setCurrentText: action((state, payload) => {
        state.currentText = payload;
    }),

    setPlayerName: action((state, payload) => {
        state.playerName = payload;
    }),

    setStorePlayerName: action((state, payload) => {
        state.storePlayerName = payload;
    }),

    createPlayerName: action((state) => {
        state.storePlayerName = state.playerName;
        state.playerName = '';
    }),

    setPlayerScore: action((state, payload) => {
      state.playerScore = payload;
    }),

    setComputerScore: action((state, payload) => {
      state.computerScore = payload;
    }),

    setFinalResult: action((state, payload) => {
        state.finalResult = payload;
    }),

    setShowResult: action((state, payload) => {
        state.showResult = payload;
    }),
    /////////////////////////////

    setShowFinalResult: action((state, payload) => {
        state.showFinalResult = payload;
    }),

    setResultWinner: action((state, payload) => {
        state.resultWinner = payload;
    }),

    setAllowClickRock: action((state, payload) => {
        state.allowClickRock = payload;
    }),

    setAllowClickPaper: action((state, payload) => {
        state.allowClickPaper = payload;
    }),

    setAllowClickScissor: action((state, payload) => {
        state.allowClickScissor = payload;
    }),

    setClickRock: action((state, payload) => {
        state.clickRock = payload;
    }),

    setClickPaper: action((state, payload) => {
        state.clickPaper = payload
    }),

    setClickScissor: action((state, payload) => {
        state.clickScissor = payload;
    }),

    setRockSelected: action((state, payload) => {
        state.rockSelected = payload;
    }),

    setPaperSelected: action((state, payload) => {
        state.paperSelected = payload;
    }),

    setScissorSelected: action((state, payload) => {
        state.scissorSelected = payload;
    }),
    ////////////////////////

    tryAgain: action((state) => {

        state.allowClickPaper= true;
        state.allowClickRock= true;
        state.allowClickScissor= true;

        state.clickPaper= true;
        state.clickRock= true;
        state.clickScissor= true;

        state.rockSelected= false;
        state.paperSelected= false;
        state.scissorSelected= false;

        state.showFinalResult = false;
        state.finalResult = '';

    }),

    resetFunc: action((state) => {

        state.startValue = 5;
        state.currentPlayer = '';
        state.currentText = '';
        state.playerName = '';
        state.storePlayerName = '';
        state.playerScore = 0;
        state.computerScore = 0;
        state.finalResult = '';
        state.showResult = '';
        state.showFinalResult= false;
        state.resultWinner= true;
        state.clickRock= true;
        state.clickPaper= true;
        state.clickScissor= true;
        state.rockSelected= false;
        state.paperSelected= false;
        state.scissorSelected= false;
        state.allowClickRock= true;
        state.allowClickPaper= true;
        state.allowClickScissor= true;
    }),

}