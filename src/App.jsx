import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import { useState, useEffect } from "react";

// Game Imports
import GameHeader from './GameComponents/GameHeader';
import GameMain from './GameComponents/GameMain';
import GameFooter from './GameComponents/GameFooter';
import StartGame from './GameComponents/start/StartGame';
import {Routes, Route, useNavigate} from 'react-router-dom';
import { DataProvider } from './GameComponents/context/DataContext';
import { useGameStore } from './GameComponents/store/useGameStore';
// The above is Game Imports

// the following is Login App code
function App() {
    const [logDisplay, setLoginDisplay] = useState(false);
    const [regDisplay, setRegDisplay] = useState(false);
    const [showHistory, setShowHistory] = useState(false);
    const [historyWidth, setHistoryWidth] = useState(false);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userName, setUserName] = useState('');

    // Edit and update ids
    const [newEmail, setNewEmail] = useState('');
    const [editEmail, setEditEmail] = useState('');
    const [newUserName, setNewUserName] = useState('');
    const [editNewUserName, setEditNewUserName] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [editNewPassword, setEditNewPassword] = useState('');

    const [updateHistory, setUpdateHistory] = useState(false);
    const [updateHistoryWidth, setUpdateHistoryWidth] = useState(false);

    // useGameStore........
    const {resetFunc} = useGameStore();
    const navigate = useNavigate();
    
    const [ids, setIds] = useState( JSON.parse(localStorage.getItem('saveIds')) || [] );

    useEffect(() => {
      setLoginDisplay(false);
      setRegDisplay(false);
      navigate('/loginPage');
    }, []);

    // saveIds
    const saveId = () => {
      if(userName.trim() !== "" && email.trim() !== "" && password !== "") {
        // 2. FIX: Read the absolute freshest array from localStorage right at submission time
        const currentSavedIds = JSON.parse(localStorage.getItem('saveIds')) || [];
        
        const newId = {'userName': userName, 'email': email, 'password': password};
        const idList = [...currentSavedIds, newId];
        
        // 3. Update state (triggers instant re-render across Main/History) and localStorage
        setIds(idList);
        localStorage.setItem('saveIds', JSON.stringify(idList));
      }

      setUserName('');
      setEmail('');
      setPassword('');
    };

    // editIds 
    const editId = () => {
                
        const newId = ids.map((selectedId) => {
          if(
            selectedId.userName === editNewUserName && 
            selectedId.email === editEmail &&
            selectedId.password === editNewPassword
          ) {
            return {...selectedId, userName: newUserName, email: newEmail, password: newPassword };
          }
          return selectedId;
        }
          );
        setIds(newId);
        localStorage.setItem('saveIds', JSON.stringify(newId));

        setNewEmail('');
    };

    // select Ids 

    const selectIds = (user) => {
      setNewUserName(user.userName);
      setEditNewUserName(user.userName);
      setNewEmail(user.email);      
      setEditEmail(user.email);
      setNewPassword(user.password);
      setEditNewPassword(user.password);

      setUpdateHistory(true);
      setUpdateHistoryWidth(true);
    };

    // The above is login app code
// __________________________________________________________________________
    // the FOllowing is Game App code
  // function going back to the start game page........................
  const startGamePage = () => {
    navigate('/');
    resetFunc();
  };
  // function End Game........................
  const endGame = () => {
    navigate('/startGame');
    resetFunc();
  };


  return (
    // the following is login code
    <>
    <DataProvider>
    <Routes>
    <Route path='/loginPage' element={< section 
    className="relative w-full h-screen bg-amber-500 ">
      
      <Header 
        setLoginDisplay={setLoginDisplay} 
        setRegDisplay={setRegDisplay}
        setShowHistory={setShowHistory}
        setHistoryWidth={setHistoryWidth}
        setUserName={setUserName}
        setEditEmail={setEditEmail}
        setPassword={setPassword}
       />
      <Main 
        logDisplay={logDisplay}
        setLoginDisplay={setLoginDisplay}
        regDisplay={regDisplay}
        setRegDisplay={setRegDisplay}
        showHistory={showHistory}
        setShowHistory={setShowHistory}
        historyWidth={historyWidth}
        setHistoryWidth={setHistoryWidth}

        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        userName={userName}
        setUserName={setUserName}

        ids={ids} 
        setIds={setIds}
        saveId={saveId}
        editId={editId}
        selectIds={selectIds}

        newEmail={newEmail}
        setNewEmail={setNewEmail}
        newUserName={newUserName}
        setNewUserName={setNewUserName}
        newPassword={newPassword}
        setNewPassword={setNewPassword}
        
        updateHistory={updateHistory}
        setUpdateHistory={setUpdateHistory}
        updateHistoryWidth={updateHistoryWidth}
        setUpdateHistoryWidth={setUpdateHistoryWidth}      

      />
      <Footer />

     </section>
    }/>

    {/* The following is Game Code */}
  {/* _________________________________________________________________ */}
      
      <Route path='/' element={<section className='w-full min-h-screen bg-slate-900 flex items-center
        justify-center
        '>
        
          <article className='text-white w-[80%] h-[90%] max-[1000px]:w-full max-[1000px]:min-h-screen
          custom_App_w_h custom_App_w_h_1024 relative
          bg-slate-50 rounded-2xl 
          grid grid-cols-1 overflow-hidden
          '>
            <GameHeader 
             endGame={endGame} />
            <GameMain />
            <GameFooter />
          </article>
        </section>
      }/>
        <Route path='/startGame' element={<StartGame startGamePage={startGamePage} />} />
      </Routes>
    </DataProvider>

    </>
  );
}

export default App;