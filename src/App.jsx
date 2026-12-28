// import axios from "axios";
// import { useEffect, useState } from "react";
// const App = () => {
//   const [userData, setUserData] = useState([]);
//  const [index, setIndex] = useState(1)
//   const getData = async () => {
//     const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
    
//     setUserData(response.data);
//   };


// useEffect(function(){
//   getData()
// },[index])



//   let printUserData = <h3 className="text-gray-400">No user avaliable</h3>;

//   if (userData.length > 0) {
//     printUserData = userData.map(function (elem , idx) {

//       return <div key={idx}> 
//         <a href={elem.url} target='_blank'>
//         <div className="h-40 w-44 bg-white rounded-xl" >
//         <img className='h-full w-full object-cover' src={elem.download_url} alt=""/>
//       </div>
//       <h2>{elem.author}</h2>
//       </a>
//       </div>
//     });
//   }

 

//   return (
//     <div className="bg-black h-full text-white p-7 ">
//       <h1 className="fixed bg-red-500 h-7 w-7 rounded">{index}</h1>
//       {/* <button
//         onClick={getData}
//         className="bg-green-600 text-white px-5 py-2  m-4 rounded active:scale-95 "
//       >
//         Get Data
//       </button> */}

//       <div className="flex flex-wrap gap-4">{printUserData}</div>
//       <div className="flex justify-center items-center p-4 gap-4">
//         <button 
//         onClick={()=>{
//           setIndex(index-1)
//         }}
//         className="bg-amber-400 text-sm text-black rounded px-4 py-4 font-semibold ">
//           Prev
//           </button>
//         <button 
//         onClick={()=>{
//           setIndex(index+1)
         
//         }}
//         className="bg-amber-400 text-sm text-black rounded px-4 py-4 font-semibold ">
//           Next
//           </button>
//       </div>
//     </div>
//   );
// };

// export default App;


import axios from "axios";
import { useEffect, useState } from "react";
const App = () => {
  const [userData, setUserData] = useState([]);
 const [index, setIndex] = useState(1)
  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
    
    setUserData(response.data);
  };


useEffect(function(){
  getData()
},[index])



  let printUserData = <h3 className="col-span-full py-32 text-center text-lg text-stone-400 animate-pulse">No user avaliable</h3>;

  if (userData.length > 0) {
    printUserData = userData.map(function (elem , idx) {

      return <div key={idx} className="group min-w-0"> 
        <a href={elem.url} target='_blank' className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">
        <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-stone-800 ring-1 ring-white/10 transition duration-300 group-hover:ring-amber-300/70 group-hover:shadow-2xl group-hover:shadow-black" >
        <img className='h-full w-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none' src={elem.download_url} alt=""/>
      </div>
      <h2 className="mt-3 truncate px-1 text-sm font-medium text-stone-300 transition-colors group-hover:text-amber-300">{elem.author}</h2>
      </a>
      </div>
    });
  }

 

  return (
    <div className="min-h-screen bg-stone-950 text-white px-4 py-20 sm:px-8 lg:px-12">
      <h1 className="fixed right-4 top-4 z-10 flex h-11 min-w-11 items-center justify-center rounded-full bg-stone-900/80 px-3 text-base font-bold text-amber-300 ring-1 ring-amber-300/40 shadow-lg backdrop-blur">{index}</h1>
      {/* <button
        onClick={getData}
        className="bg-green-600 text-white px-5 py-2  m-4 rounded active:scale-95 "
      >
        Get Data
      </button> */}

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">{printUserData}</div>
      <div className="flex justify-center items-center pt-14 gap-3">
        <button 
        onClick={()=>{
          setIndex(index-1)
        }}
        className="min-w-28 cursor-pointer rounded-full border border-stone-700 px-6 py-3 text-sm font-semibold text-stone-200 transition hover:border-amber-300 hover:text-amber-300 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">
          Prev
          </button>
        <button 
        onClick={()=>{
          setIndex(index+1)
         
        }}
        className="min-w-28 cursor-pointer rounded-full border border-amber-300 bg-amber-300 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">
          Next
          </button>
      </div>
    </div>
  );
};

export default App;