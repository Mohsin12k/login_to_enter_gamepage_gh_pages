import { FaTrashAlt, FaBusAlt } from "react-icons/fa";

const ListData = ({ user, ids, setIds, selectIds,
                   setUpdateHistory, setUpdateHistoryWidth,
                   setHistoryWidth, setShowHistory 
                  }) => {
  
  const handleDelete = () => {
    const updatedUserData = ids.filter((item) => item.email !== user.email);
    
    setIds(updatedUserData);
    
    localStorage.setItem("saveIds", JSON.stringify(updatedUserData));
  };

  return (
    <section className="grid grid-cols-[1fr_2fr_1fr] overflow-y-auto border border-black
    first:rounded-t-2xl last:rounded-b-2xl first:rounded-tl-2xl last:rounded-bl-2xl
    transition-all duration-200 ease-in-out focus:bg-[#333] hover:bg-[#333]
    focus:text-white hover:text-white cursor-pointer ">
      <div className="pl-2">
        {`Name: ${user.userName}`}
      </div>
      
      <div className="flex flex-col justify-center items-center">
        <div>{`Email: ${user.email}`}</div>
        <div>{`Password: ${user.password}`}</div>
      </div>
      
      <div className="flex justify-center items-center">
        <FaTrashAlt 
          onClick={handleDelete} 
          className="transition-all duration-200 ease-in-out
           cursor-pointer focus:text-red-500 hover:text-red-500 mr-5" 
        />

        <FaBusAlt 
          className="transition-all duration-200 ease-in-out
           cursor-pointer focus:text-red-500 hover:text-red-500"
          onClick={() => {
          selectIds(user);
          setUpdateHistory(true);
          setUpdateHistoryWidth(true);
          setHistoryWidth(false);
          setShowHistory(false);
        }}
        />
      </div>
    </section>
  );
};

export default ListData;