import fairy from './img/fairy.jpg';
import MainLoginInputs from './MainInputs/MainLoginInputs';
import MainRegInputs from './MainInputs/MainRegInputs';
import History from './History/History';
import UpdateHistory from './History/UpdateHIstory';

const Main = ({
    logDisplay, setLoginDisplay, 
    regDisplay, setRegDisplay,
    showHistory, setShowHistory,
    historyWidth, setHistoryWidth,
    email, setEmail, password, setPassword,
    userName, setUserName, saveId,
    ids, setIds, editId, setNewEmail, newEmail,
    selectIds,  updateHistory, setUpdateHistory,
    updateHistoryWidth, setUpdateHistoryWidth,
    newUserName, setNewUserName,
    newPassword, setNewPassword,
}) => {

  return (
    <main className="absolute w-full h-full z-0">
        <img src={fairy} alt='Lion img in the sunset' className='w-full h-full absolute'  />
          <section className='absolute z-10 flex justify-center items-center w-full h-full'>
            
            {/* Login page code */}
            <article className={`${logDisplay ? 'custom-block':'custom-hidden'} 
            w-[30%] h-[55%] custom-login-page
            backdrop-blur-md rounded-2xl transition-all duration-200 ease-in-out
              focus:shadow-[0px_0px_20px_5px_#FFFFFF] hover:shadow-[0px_0px_20px_5px_#FFFFFF]
              focus:backdrop-blur-[14px] hover:backdrop-blur-[14px]
            `}>
              <div className=' w-full h-6 flex justify-end'>
                <div className=' text-2xl font-semibold w-[12%] h-10'>
                  <span
                    onClick={() => {
                      setLoginDisplay(false);
                      setRegDisplay(false);
                      setUserName('');
                      setEmail('');
                      setPassword('');
                    }} 
                    className='
                    flex justify-center items-center cursor-pointer
                    relative z-10 w-full h-full rounded-tr-2xl rounded-bl-2xl
                     transition-all duration-500 ease-in-out focus:bg-[#FFFFFF]
                      hover:bg-[#FFFFFF] after:mr-2 before:mr-2 after:absolute 
                      after:content-[""] after:w-[80%] after:h-0.5 after:bg-white
                       after:right-0 after:transform after:rotate-45 after:rounded-2xl 
                       after:transition-all after:duration-500 after:ease-in-out 
                       before:transition-all before:duration-500 before:ease-in-out
                        before:absolute before:content-[""] before:w-[80%] before:h-0.5
                         before:bg-white before:right-0 before:transform before:-rotate-45
                          before:rounded-2xl focus:after:bg-[#1F2937] 
                          hover:after:bg-[#1F2937] focus:before:bg-[#1F2937]
                           hover:before:bg-[#1F2937] custom-rotate-after-720 
                           custom-rotate-before-720 custom-after-before-width'
                  ></span>
                </div>
              </div>

              <h1 className='transform -translate-y-7 z-10 top-0 text-center
               mt-1 text-2xl font-bold tracking-widest text-white'>
                Login
              </h1>
              
              <MainLoginInputs 
                setLoginDisplay={setLoginDisplay}
                setRegDisplay={setRegDisplay}
                setShowHistory={setShowHistory}
              />
            </article>

            {/* Registration page code */}
            <article className={`${regDisplay ? 'custom-block':'custom-hidden'} w-[30%] h-[65%] 
            backdrop-blur-md rounded-2xl transition-all duration-200 ease-in-out
              focus:shadow-[0px_0px_20px_5px_#FFFFFF] hover:shadow-[0px_0px_20px_5px_#FFFFFF]
              focus:backdrop-blur-[14px] hover:backdrop-blur-[14px] custom-register-page
            `}>
              <div className=' w-full h-6 flex justify-end'>
                <div className=' text-2xl font-semibold w-[12%] h-10'>
                  <span 
                    onClick={() => {
                      setLoginDisplay(false);
                      setRegDisplay(false);
                    }} 
                    className='flex justify-center items-center 
                    cursor-pointer relative z-10 w-full h-full rounded-tr-2xl 
                    rounded-bl-2xl transition-all duration-500 ease-in-out focus:bg-[#FFFFFF]
                     hover:bg-[#FFFFFF] after:mr-2 before:mr-2 after:absolute after:content-[""] 
                     after:w-[80%] after:h-0.5 after:bg-white after:right-0 
                     after:transform  after:rotate-45  after:rounded-2xl
                      after:transition-all after:duration-500 after:ease-in-out 
                     before:transition-all before:duration-500 before:ease-in-out before:absolute 
                     before:content-[""] before:w-[80%] before:h-0.5 before:bg-white before:right-0
                      before:transform before:-rotate-45 before:rounded-2xl focus:after:bg-[#1F2937]
                       hover:after:bg-[#1F2937] focus:before:bg-[#1F2937] hover:before:bg-[#1F2937]
                        custom-rotate-after-720 custom-rotate-before-720 custom-after-before-width'
                  ></span>
                </div>
              </div>

              <h1 className='transform -translate-y-7 z-10 top-0 text-center mt-1
               text-2xl font-bold tracking-widest text-white'>
                Registration
              </h1>
              
              <MainRegInputs 
                setRegDisplay={setRegDisplay} 
                setLoginDisplay={setLoginDisplay}
                setShowHistory={setShowHistory}
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
                userName={userName}
                setUserName={setUserName}
                saveId={saveId}
              />
            </article>

            {/* History code */}
            <History 
              setLoginDisplay={setLoginDisplay} 
              setRegDisplay={setRegDisplay} 
              showHistory={showHistory} 
              setShowHistory={setShowHistory}
              historyWidth={historyWidth}
              setHistoryWidth={setHistoryWidth}
              setUpdateHistory={setUpdateHistory}
              setUpdateHistoryWidth={setUpdateHistoryWidth}
              ids={ids}       
              setIds={setIds} 
              selectIds={selectIds}

            />

            <UpdateHistory
              editId={editId}
              setNewEmail={setNewEmail}
              newEmail={newEmail}
              updateHistory={updateHistory}
              updateHistoryWidth={updateHistoryWidth}
              setUpdateHistory={setUpdateHistory}
              setUpdateHistoryWidth={setUpdateHistoryWidth}
              setShowHistory={setShowHistory}
              setHistoryWidth={setHistoryWidth}
              newUserName={newUserName}
              setNewUserName={setNewUserName}
              newPassword={newPassword}
              setNewPassword={setNewPassword}
              
            />
          </section>
    </main>
  )
}

export default Main;