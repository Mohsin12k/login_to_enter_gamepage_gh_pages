import End from './End';
import Reset from './Reset';
import { useStoreState, useStoreActions } from 'easy-peasy';
import { useContext } from 'react';
import { DataContext } from './context/DataContext';

const Header = ({endGame}) => {

  const {resetInterval} = useContext(DataContext);

  const {
    startValue, currentPlayer, currentText, playerName
  } = useStoreState(state => 
    ({
    startValue: state.startValue,
    currentPlayer: state.currentPlayer,
    currentText: state.currentText,
    playerName: state.playerName,
  }));

  const { setPlayerName, createPlayerName, resetFunc } = useStoreActions((actions) => ({
    setPlayerName: actions.setPlayerName,
    createPlayerName: actions.createPlayerName,
    resetFunc: actions.resetFunc
  }))

  return (
      <section className="w-full h-[10%] rounded-tr-2xl rounded-tl-2xl
      flex flex-col absolute top-0
      ">
        <article className="w-full h-[80%]">
          <form className="w-full h-full" onSubmit={(e) => e.preventDefault()}>
            <input
            className="w-[90%] h-full bg-slate-300 border-none outline-none font-bold text-lg
              tracking-widest capitalize text-black text-shadow-[0_0_20px_#4ade80] custom_h_p
              placeholder:text-shadow-[0_0_20px_#4ade80] placeholder:text-[#333]
              placeholder:text-center placeholder:tracking-widest
               rounded-tl-2xl
            "
            type="text" 
            placeholder="Enter Player Name"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            />
            <button 
            onClick={() =>{
             createPlayerName();
            }}
            className='w-[10%] h-full rounded-tr-2xl bg-green-600 font-bold
            tracking-widest custom_header_btn
            '>
              Enter
            </button>
          </form>
        </article>
        <article className="flex items-center justify-between w-full h-[80%] custom_h_p bg-blue-500">
          <div className="flex items-center custom_h_p custom_h_text custom_h_p2 text-center tracking-widest
          text-white text-shadow-[0_0_20px_#4ade80] font-bold uppercase">
            Turn:<span>{currentText}--{currentPlayer}</span><span className='font-medium'>[{startValue}]</span>
          </div>
          <Reset resetFunc={resetFunc} resetInterval={resetInterval} />
          <End endGame={endGame} />
        </article>
      </section>
        
  )
}

export default Header