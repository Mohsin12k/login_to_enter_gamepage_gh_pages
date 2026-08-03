import Button from './Button';

const HeaderArticle2 = ({setLoginDisplay, setRegDisplay, setShowHistory, setHistoryWidth,
  setUserName, setEmail, setPassword
}) => {
  return (
    <article className='custom-header-article-2 w-[50%] h-full 
          flex justify-end items-center text-white m-3 
          transition-all duration-200 ease-in-out group-focus/mlr:mr-5 group-hover/mlr:mr-5
          custom-center-txt-btn '>
          <ul className='custom-header-selector-txt list-none flex justify-between 
           items-center w-[80%] mt-2'>
            <li className='relative cursor-pointer border-none outline-none
             after:absolute after:context-[""] after:left-0 after:bottom-0 after:w-full
             after:h-[2.2px] after:bg-amber-50 after:shadow-[0px_0px_20px_5px_#4ade80]
              after:rounded-2xl after:transform after:origin-center after:scale-0
              focus:after:scale-105 hover:after:scale-105 after:transition-all 
              after:duration-200 after:ease-in-out
              '>Home</li>
            <li className='relative cursor-pointer border-none outline-none
              after:absolute after:context-[""] after:left-0 after:bottom-0 after:w-full
              after:h-[2.2px] after:bg-amber-50 after:shadow-[0px_0px_20px_5px_#4ade80]
              after:rounded-2xl after:transform after:origin-center after:scale-0
              focus:after:scale-105 hover:after:scale-105 after:transition-all 
               after:duration-200 after:ease-in-out
            '>Services</li>
            <li
             onClick={() => {
              setShowHistory(false);
              setHistoryWidth(false);
              setLoginDisplay(false);
              setRegDisplay(true);
            }}
             className='relative cursor-pointer border-none outline-none
              after:absolute after:context-[""] after:left-0 after:bottom-0 after:w-full
              after:h-[2.2px] after:bg-amber-50 after:shadow-[0px_0px_20px_5px_#4ade80]
              after:rounded-2xl after:transform after:origin-center after:scale-0
              focus:after:scale-105 hover:after:scale-105 after:transition-all 
               after:duration-200 after:ease-in-out
            '>Regester Now</li>
            <li 
            onClick={() => {
              setShowHistory(true);
              setHistoryWidth(true);
              setLoginDisplay(false);
              setRegDisplay(false);

            }
          }
            className='relative cursor-pointer border-none outline-none mr-20
              after:absolute after:context-[""] after:left-0 after:bottom-0 after:w-full
              after:h-[2.2px] after:bg-amber-50 after:shadow-[0px_0px_20px_5px_#4ade80]
              after:rounded-2xl after:transform after:origin-center after:scale-0
              focus:after:scale-105 hover:after:scale-105 after:transition-all 
               after:duration-200 after:ease-in-out
            '>History</li>
          </ul>

          <Button 
          setLoginDisplay={setLoginDisplay} 
          setRegDisplay={setRegDisplay}
          setHistoryWidth={setHistoryWidth}
          setShowHistory={setShowHistory}
          setUserName={setUserName}
          setEmail={setEmail}
          setPassword={setPassword}
           />
    </article>
  )
}

export default HeaderArticle2