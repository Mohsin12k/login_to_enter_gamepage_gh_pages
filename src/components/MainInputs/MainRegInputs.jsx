import { useRef } from "react";

const MainRegInputs = ({setRegDisplay, setLoginDisplay,
                        setShowHistory,   email, setEmail, 
                        password, setPassword, userName, 
                        setUserName, saveId
            }) => {

  const checkBoxRef = useRef(null);

  const handleCheckBoxClick = () => {
    if(checkBoxRef.current) {
    checkBoxRef.current.click();
    }
  };

  const unCheck = () => {
    if(checkBoxRef.current){
      checkBoxRef.current.checked = false;
    }
  };
  
  return (
    <>
        <section className="flex justify-center items-center w-full h-[90%]
         -mt-5">
          <form className="flex flex-col justify-between w-[90%] h-[85%]"
           onSubmit={(e) => e.preventDefault()}
          >
            
            {/* UserName code */}

            <article className="relative custom-email-container flex flex-col w-full h-[25%]
            ">
              <span>
                <i className={`fa-solid fa-user absolute bottom-0 right-0 text-black
                ${userName ? 'text-green-300' : ''}
                `}></i>             
              </span>

              <input 
              className="absolute outline-none pl-2
              border-b border-[#333] custom-email-input bottom-0 w-full
              "
              autoFocus
              id="username"
              type="text"
              value={userName}
              required
              placeholder="Please Enter Username"
              onChange={(e) => {
                setUserName(e.target.value);
              }}

              />
              <label htmlFor="username" 
               className={`absolute inline-block pl-2
              font-bold tracking-widest custom-move-label
              mt-3
              ${userName ? 'keepUp' : ''}
              `}
              >Username</label>
            </article>

            {/* Email code */}

            <article className="relative custom-email-container flex flex-col w-full h-[25%]
            ">
              <span>
                <i className={`fa-solid fa-at absolute right-0 bottom-0 text-black
                  ${email ? 'text-green-300' : ''}
                  `}></i>
              </span>

              <input 
              className="absolute outline-none pl-2
              border-b border-[#333] custom-email-input bottom-0 w-full
              "
              autoFocus
              id="Email"
              type="text"
              value={email}
              required
              placeholder="Please Enter Email"
              onChange={(e) => {
                setEmail(e.target.value);
              }}

              />
              <label htmlFor="Email" 
               className={`absolute inline-block pl-2
              font-bold tracking-widest custom-move-label
              mt-3
              ${email ? 'keepUp' : ''}
              `}
              >Email</label>
            </article>

            {/* Password Code */}

            <article className="relative custom-password-container flex flex-col w-full h-[25%]">

              <span>
                <i className={`fa-solid fa-lock absolute right-0 bottom-0 text-black
                transition-all duration-400 ease-out
                  ${password ? 'text-green-300 mr-6.5' : ''}
                  `}></i>
              </span>

              <input 
              className="absolute outline-none pl-2 
              border-b border-[#333] custom-email-input bottom-0 w-full"
              id="Password"
              type="password"
              value={password}
              required
              placeholder="Please Enter Password"
              onChange={(e) => setPassword(e.target.value)}
              />
              <label htmlFor="Password"
                className={`absolute inline-block pl-2
                  font-bold tracking-widest custom-move-label
                  mt-3
                  ${password ? 'keepUp' : ''}
                  `}
                >Password
              </label>
              </article>

              {/* check box code */}

              <article className="flex justify-center items-center text-white py-2">
              <div>
                <input
                className=" cursor-pointer"
                ref={checkBoxRef}
                type="checkbox"
                required
                />
                <label htmlFor="CheckBox"
                onClick={handleCheckBoxClick} 
                className="mr-2 cursor-pointer"
                > I agree to the terms & conditions.
                </label>
              </div>
              </article>

              <article className='flex justify-center items-center w-full h-10 mt-1.5'>

                {/* button code */}

              <button 
                onClick={saveId}
                className='w-[90%] h-full text-[#FFFFFF] transition-all duration-200
              ease-in-out cursor-pointer font-semibold tracking-widest
                focus:shadow-[0px_0px_20px_2px_#24A0ED] hover:shadow-[0px_0px_20px_2px_#24A0ED]
                focus:text-shadow-[0px_0px_20px_#FFFFFF] hover:text-shadow-[0px_0px_20px_#FFFFFF]
                bg-[#24A0ED] rounded-2xl hover:bg-[#0072B5]'>
                Submit
              </button>
            </article>
            <p className='text-center mt-3 text-white tracking-widest font-semibold'>
              Already have an account?
              <span 
              onClick={() => {
              setRegDisplay(false);
              setLoginDisplay(true);
              setUserName('');
              setEmail('');
              setPassword('');
              unCheck();
              setShowHistory(false);

                }}
              className='ml-1 text-[#24A0ED] underline
              cursor-pointer uppercase transition-all duration-200 ease-in-out 
              focus:text-shadow-[0px_0px_20px_#24A0ED] hover:text-shadow-[0px_0px_20px_#24A0ED]
              '>Login</span>
            </p>
            
          </form>
        </section>
        
    </>
  )
}

export default MainRegInputs