
const Button = ({setLoginDisplay, setRegDisplay, setHistoryWidth, setShowHistory,
  setUserName, setEmail, setPassword
}) => {
  return (
    <button
    onClick={() => {
      setLoginDisplay(true);
      setRegDisplay(false);
      setHistoryWidth(false);
      setShowHistory(false);
      setUserName('');
      setEmail('');
      setPassword('');
    }}
     className='ml-5 mt-2 px-[5%] h-[50%] bg-[#FF7A00]
     text-white rounded-2xl cursor-pointer transition-all duration-300 ease-in-out
    border-none outline-none text-xl font-bold tracking-widest focus:bg-white
    focus:text-black focus:shadow-[0px_0px_20px_5px_#FF7A00] 
    focus:text-shadow-[0px_0px_20px_#FF7A00]
    hover:bg-white
  hover:text-black hover:shadow-[0px_0px_20px_5px_#FF7A00] 
    hover:text-shadow-[0px_0px_20px_#FF7A00]
    '>
        Login
    </button>
  )
}

export default Button