import { FaUpload } from "react-icons/fa";

const History = ({
  setLoginDisplay, setRegDisplay, 
   setShowHistory, setHistoryWidth,
   editId, setNewEmail, newEmail,
    updateHistory, setUpdateHistory,
    updateHistoryWidth, setUpdateHistoryWidth,
    newUserName, setNewUserName,
    newPassword, setNewPassword
}) => {   

  
  return (
    <>
        <section className={` ${updateHistory ? 'custom-block':'custom-hidden'} 
        ${updateHistoryWidth ? 'custom-more-width':'custom-remove-w-h'}
         h-[55%] backdrop-blur-md rounded-2xl transition-all duration-200 ease-in-out
          focus:shadow-[0px_0px_20px_5px_#FFFFFF] hover:shadow-[0px_0px_20px_5px_#FFFFFF]
           focus:backdrop-blur-[14px] hover:backdrop-blur-[14px] relative`}>
            <div className=' w-full h-6 flex justify-end'>
              <div className=' text-2xl font-semibold w-[12%] h-10 '>
                  <span
                onClick={() => {
                    setLoginDisplay(true);
                    setRegDisplay(false);
                    setShowHistory(false);
                    setHistoryWidth(false);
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
              Update History
            </h1>

    
        <article className="absolute z-10 bottom-0 w-full h-[85%] rounded-bl-2xl 
            rounded-br-2xl pl-3 pr-3 flex justify-center items-start">

       {/*form code  */}
              
         <form className="flex flex-col justify-between items-center w-[90%] h-full"
           onSubmit={(e) => e.preventDefault()}
          >

            {/* Username code */}
         <article className="relative custom-email-container flex flex-col w-full h-[15%]
         -mt-3 -mb-30
            ">
              <span>
                <i className={`fa-solid fa-user absolute bottom-0 right-0 text-black
                ${newUserName ? 'text-green-300' : ''}
                `}></i>             
              </span>

              <input 
              className="absolute outline-none pl-2
              border-b border-[#333] custom-email-input bottom-0 w-full
              "
              autoFocus
              id="username"
              type="text"
              value={newUserName}
              required
              placeholder="Please Enter Username"
              onChange={(e) => {
                setNewUserName(e.target.value);
              }}

              />
              <label htmlFor="username" 
               className={`absolute inline-block pl-2
              font-bold tracking-widest custom-move-label
              ${newUserName ? 'keepUp' : ''}
              `}
              >Username</label>
            </article> 

            {/* Email code */}

            <article className="relative custom-email-container flex flex-col w-full h-[15%]
            mt-30
            ">
              <span>
                <i className={`fa-solid fa-at absolute right-0 bottom-0 text-black
                  ${newEmail ? 'text-green-300' : ''}
                  `}></i>
              </span>

              <input 
              className="absolute outline-none pl-2
              border-b border-[#333] custom-email-input bottom-0 w-full
              "
              autoFocus
              id="Email"
              type="text"
              value={newEmail}
              required
              placeholder="Please Enter Email"
              onChange={(e) => {
                setNewEmail(e.target.value);
              }}

              />
              <label htmlFor="Email" 
               className={`absolute inline-block pl-2
              font-bold tracking-widest custom-move-label
              ${newEmail ? 'keepUp' : ''}
              `}
              >Email</label>
            </article>

            {/* Password Code */}

            <article className="relative custom-password-container flex flex-col w-full h-[15%]
             mb-20">

              <span>
                <i className={`fa-solid fa-lock absolute right-0 bottom-0 text-black
                transition-all duration-400 ease-out
                  ${newPassword ? 'text-green-300 mr-6.5' : ''}
                  `}></i>
              </span>

              <input 
              className="absolute outline-none pl-2 
              border-b border-[#333] custom-email-input bottom-0 w-full"
              id="Password"
              type="text"  // this password is make text to show it for changing
              value={newPassword}
              required
              placeholder="Please Enter Password"
              onChange={(e) => setNewPassword(e.target.value)}
              />
              <label htmlFor="Password"
                className={`absolute inline-block pl-2
                  font-bold tracking-widest custom-move-label
                  ${newPassword ? 'keepUp' : ''}
                  `}
                >Password
              </label>
              </article>

             <FaUpload onClick={() => {
                    editId();
                    setUpdateHistory(false);
                    setUpdateHistoryWidth(false);
                    setShowHistory(true);
                    setHistoryWidth(true);
                  }} 
                    className="text-white cursor-pointer text-sm 
                    w-full bg-amber-300 h-10 rounded-2xl flex justify-center items-center
                    hover:bg-amber-400 focus:bg-amber-400 
                    transition-all duration-200 ease-in-out hover:text-gray-300
                    focus:text-gray-300 hover:shadow-[0px_0px_20px_5px_#FF7A00] 
                    focus:shadow-[0px_0px_20px_5px_#FF7A00] mb-5"

                  />
            
          </form>
            </article>
            
        </section>
    </>
  )
}

export default History;