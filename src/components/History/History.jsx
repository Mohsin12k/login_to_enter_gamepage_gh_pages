import ListData from "./ListData";

const History = ({
  setLoginDisplay, setRegDisplay, 
  showHistory, setShowHistory, historyWidth, setHistoryWidth,
  ids, setIds, selectIds, setUpdateHistory, setUpdateHistoryWidth
}) => {   

  
  return (
    <>
        <section className={` ${showHistory ? 'custom-block':'custom-hidden'} 
        ${historyWidth ? 'custom-more-width':'custom-remove-w-h'}
         h-[55%] backdrop-blur-md rounded-2xl transition-all duration-200 ease-in-out
          focus:shadow-[0px_0px_20px_5px_#FFFFFF] hover:shadow-[0px_0px_20px_5px_#FFFFFF]
           focus:backdrop-blur-[14px] hover:backdrop-blur-[14px] relative`}>
            <div className=' w-full h-6 flex justify-end'>
              <div className=' text-2xl font-semibold w-[12%] h-10'>
                  <span
                onClick={() => {
                    setLoginDisplay(true);
                    setRegDisplay(false);
                    setShowHistory(false);
                    setHistoryWidth(false);
                    setUpdateHistory(false);
                    setUpdateHistoryWidth(false);
                }} 
                className='flex justify-center items-center cursor-pointer 
                    relative z-10 w-full h-full rounded-tr-2xl rounded-bl-2xl
                    transition-all duration-500 ease-in-out focus:bg-[#FFFFFF] 
                    hover:bg-[#FFFFFF] after:mr-2 before:mr-2 after:absolute after:content-[""]
                    after:w-[80%] after:h-0.5 after:bg-white after:right-0 after:transform 
                    after:rotate-45 after:rounded-2xl after:transition-all after:duration-500
                    after:ease-in-out before:transition-all before:duration-500 before:ease-in-out 
                    before:absolute before:content-[""] before:w-[80%] before:h-0.5 before:bg-white 
                    before:right-0 before:transform before:-rotate-45 before:rounded-2xl
                    focus:after:bg-[#1F2937] hover:after:bg-[#1F2937] focus:before:bg-[#1F2937]
                    hover:before:bg-[#1F2937] custom-rotate-after-720 
                    custom-rotate-before-720 custom-after-before-width'
                  ></span>
              </div>
            </div>

            <h1 className='transform -translate-y-7 z-10 top-0 text-center mt-1 
            text-2xl font-bold tracking-widest text-[#333]'>
              History
            </h1>

            <article className="w-full h-[90%] -mt-2 absolute">
                <ul className="w-full h-full p-2">
                  {ids.map((user, index) => (
                    <ListData 
                      user={user}
                      key={index}
                      ids={ids}       
                      setIds={setIds} 
                      selectIds={selectIds}
                      setUpdateHistory={setUpdateHistory}
                      setUpdateHistoryWidth={setUpdateHistoryWidth}
                      setHistoryWidth={setHistoryWidth}
                      setShowHistory={setShowHistory}
                      
                    />
                  ))}
                </ul>

                </article>
            
        </section>
    </>
  )
}

export default History;