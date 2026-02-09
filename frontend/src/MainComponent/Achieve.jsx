import React from 'react'
import { useState } from 'react';
import SearchBar from '../Component/SearchBar'
import Navbar from '../MainComponent/Navbar';
import { PageWrapper } from '../Animation/PageWrapper';

const Achieve = () => {

    const [diary,setDiary] = useState(false);

    const steps = [
  { id: "01", title: "Lorem Ipsum", color: "bg-yellow-400" },
  { id: "02", title: "Lorem Ipsum", color: "bg-indigo-400" },
  { id: "03", title: "Lorem Ipsum", color: "bg-green-400" },
  { id: "04", title: "Lorem Ipsum", color: "bg-teal-400" },
  { id: "05", title: "Lorem Ipsum", color: "bg-blue-400" },
  { id: "06", title: "Lorem Ipsum", color: "bg-yellow-400" },
  { id: "07", title: "Lorem Ipsum", color: "bg-indigo-400" },
  { id: "08", title: "Lorem Ipsum", color: "bg-green-400" },
  { id: "09", title: "Lorem Ipsum", color: "bg-teal-400" },
  { id: "10", title: "Lorem Ipsum", color: "bg-blue-400" },
    ];

    const filterByDiary = [
      "Today","This Week","This Month"
   ];
  return (
    <>

    <Navbar/>
    <PageWrapper>

  <div className="main bg-slate-100 px-3 px-md-5">

    <div className="diary md:bg-slate-100  pt-4   ">
    <SearchBar/>
     {/* diary_Heading */}
     
       
   <div className="diary_Heading d-grid  ps-2 ps-md-5 mx-auto ">
        <p className="mb-2 mb-md-3 text-2xl  fw-semibold pt-2 text-[#008080]">Achieved Notes</p>
        </div>

     {/* diaryBox */}

      {diary ? <div className='text-center mt-5 min-vh-100'>
       <h1 className='text-center text-3xl fw-bold  text-[#008080]'>No Recent Diary!</h1> 
            <button type="submit" className="px-2   m-auto rounded-pill text-white p-1 font-semibold border-2 border-white m-2 bg-[#2563EB] shadow-md hover:bg-[#1E40AF] transition">
                Write Your First Diary
            </button>
            </div>:

    <div className="diary_Contianer  mx-auto mt-3 grid gap-3 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3" >
        {steps.map((data,index)=>(
            <div className=" content transition-transform hover:-translate-y-2 duration-300 
                bg-white rounded-xl shadow-md overflow-hidden " key={index} >
                <div className={`h-1 ${data.color}`}></div>

                <div className="diaryList mt-3 ps-2 ps-lg-3">
                     <p className='mb-2 text-sm font-semibold text-slate-800  uppercase '>{data.title}</p>             
                    <p className="text-xs leading-relaxed text-slate-500">adipisicing elit Non vitae porro labore. voluptatibus 
                      Non vitae porro labore voluptatibus afkk</p>
                </div>

                 <div className="flex items-center justify-between p-2 p-lg-3 text-xs text-slate-500">
                    <span>10/10/10</span>
                    <span><i className="bi bi-three-dots-vertical curser-pointer"></i></span>
                  </div>
            </div>
        ))}      
        </div>
        }

     {/* ----diaryBox--- */}

    </div> 
    </div>
          
    </PageWrapper>
    </>
  )
}

export default Achieve