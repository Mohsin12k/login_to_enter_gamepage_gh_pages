import HeaderArticle1 from './HeaderArticles/HeaderArticle1';
import HeaderArticle2 from './HeaderArticles/HeaderArticle2';

const Header = ({setLoginDisplay, setRegDisplay, setShowHistory, setHistoryWidth,
  setUserName, setEmail, setPassword
}) => {
  return (
    <header className='absolute z-10 w-full h-[12%] backdrop-blur-sm hover:border-b
     transition-all duration-200 ease-in-out group/mlr
     hover:border-black hover:shadow-[0px_0px_20px_5px_#333] hover:backdrop-blur-[10px]'>
      <section className="w-full h-full transform -translate-y-2 flex justify-between items-center">
        <HeaderArticle1 />
        <HeaderArticle2
         setLoginDisplay={setLoginDisplay} 
         setRegDisplay={setRegDisplay} 
         setShowHistory={setShowHistory}
         setHistoryWidth={setHistoryWidth}
         setUserName={setUserName}
         setEmail={setEmail}
         setPassword={setPassword}
         />
      </section>
    </header>
  )
}

export default Header