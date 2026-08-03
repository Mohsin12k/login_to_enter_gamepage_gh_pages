import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useGameStore } from "../../GameComponents/store/useGameStore";

const MainInputs = ({setLoginDisplay, setRegDisplay, setShowHistory,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const {resetFunc} = useGameStore();

  const checkBoxRef = useRef(null);

  const unCheck = () => {
    if(checkBoxRef.current){
      checkBoxRef.current.checked = false;
    }
  };

  // Reading Data

  const confirmId = () => {

  const allUserIds = JSON.parse(localStorage.getItem('saveIds')) || [];

   const user = allUserIds.find((specificUser) => specificUser.email === email);

   if(!user) {
    alert('Invalid Email');
   } else if(user.password !== password){
    alert('Invalid Password');
   }
   
   else {
    navigate('/startGame');
    resetFunc();
    setEmail('');
    setPassword('');
   }
};
  
  return (
    <>
        <section className="flex justify-center items-center w-full h-[90%]
         -mt-5">
          <form className="flex flex-col justify-between w-[90%] h-[85%]" 
          onSubmit={(e) => e.preventDefault()}
          >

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
               className={`absolute inline-block pl-2 mt-5
              font-bold tracking-widest custom-move-label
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
                className={`absolute inline-block pl-2 mt-5
                  font-bold tracking-widest custom-move-label
                  ${password ? 'keepUp' : ''}
                  `}
                >Password
              </label>
              </article>

              {/* Remember me and forgot password code */}

              <article className="flex justify-between items-center text-white">
              <div>
                <label 
                htmlFor="CheckBox" className="mr-2 cursor-pointer"
                >Remember Me
                </label>
                <input
                className=" cursor-pointer"
                ref={checkBoxRef}
                id="CheckBox"
                type="checkbox"
                />
              </div>
              <p>
                Forgot Password?
              </p>
              </article>

              {/* button code */}

            <article className='flex justify-center items-center w-full h-10 mt-1.5'>
              <button
               onClick={confirmId}
               className='w-[90%] h-full text-[#FFFFFF] transition-all duration-200
              ease-in-out cursor-pointer font-semibold tracking-widest
                focus:shadow-[0px_0px_20px_2px_#24A0ED] hover:shadow-[0px_0px_20px_2px_#24A0ED]
                focus:text-shadow-[0px_0px_20px_#FFFFFF] hover:text-shadow-[0px_0px_20px_#FFFFFF]
                bg-[#24A0ED] rounded-2xl hover:bg-[#0072B5]'>
                Login
              </button>
            </article>
            <p className='text-center mt-3 text-white tracking-widest font-semibold'>
                Don't have an account?
                <span 
                onClick={() => {
                    setRegDisplay(true);
                    setLoginDisplay(false);
                    setEmail('');
                    setPassword('');
                    unCheck();
                    setShowHistory(false);
                    }}
                className='ml-1 text-[#24A0ED] underline
                cursor-pointer uppercase transition-all duration-200 ease-in-out 
                focus:text-shadow-[0px_0px_20px_#24A0ED] hover:text-shadow-[0px_0px_20px_#24A0ED]
                '>Register</span>
            </p>
            
          </form>
        </section>
        
    </>
  )
}

export default MainInputs