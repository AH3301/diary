import React from 'react'
import FolderCard from "./FolderCard"
import Diary from './Diary';
import {Nav} from './Nav'
import Calendar from './Calender';
// import DiaryList from './DiaryList';

const Home = () => {
      const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const dates = Array.from({ length: 31 }, (_, i) =>  i + 1);

  return (
    <>
    <Nav/>
     {/* Main  */}
     <Calendar/>
 <div className="container-fluid d-flex w-100 gap-3 h-100">


        {/* <Calendar/> */}
      
         {/* Folder */}
        <div className="folder">

                <FolderCard/>
                <Diary/>
        </div>
         

       </div>
       
    </>
  )
}

export default Home