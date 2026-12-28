import axios from "axios";
import { useEffect, useState } from "react";
const App = () => {
  const [userData, setUserData] = useState([]);

  const getData = async () => {
    const response = await axios.get(
      "https://picsum.photos/v2/list?page=3&limit=30",
    );
    setUserData(response.data);
  };


useEffect(function(){
  getData()
},[])



  let printUserData = <h3 className="text-gray-400">No user avaliable</h3>;

  if (userData.length > 0) {
    printUserData = userData.map(function (elem , idx) {

      return <div key={idx}> 
        <a href={elem.url} target='_blank'>
        <div className="h-40 w-44 bg-white rounded-xl" >
        <img className='h-full w-full object-cover' src={elem.download_url} alt=""/>
      </div>
      <h2>{elem.author}</h2>
      </a>
      </div>
    });
  }

  return (
    <div className="bg-black h-screen text-white">
      {/* <button
        onClick={getData}
        className="bg-green-600 text-white px-5 py-2  m-4 rounded active:scale-95 "
      >
        Get Data
      </button> */}

      <div className="flex flex-wrap gap-4">{printUserData}</div>
      <div className="flex justify-center items-center p-4 gap-4">
        <button className="bg-amber-400 text-sm text-black rounded px-4 py-4 font-semibold ">Prev</button>
        <button className="bg-amber-400 text-sm text-black rounded px-4 py-4 font-semibold ">Next</button>
      </div>
    </div>
  );
};

export default App;
