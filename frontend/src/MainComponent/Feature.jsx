import React from 'react'
import { useNavigate } from 'react-router-dom'

export const Feature = () => {

  const navagate = useNavigate();
    const datas = [
        {id:1,icon:"",content:"My Folder",para:"View Folder",nav:"/folder",icon:'bi bi-journal-plus'},
        {id:2,icon:"",content:"My Daries",para:"View All Entries",nav:"/diary",icon:'bi bi-card-text'},
        {id:3,icon:"",content:"Calendar",para:"View by date",nav:'/calender',icon:'bi bi-calendar-date'},
    ]
    
  return (
    <>
    
     <div className="featues rounded-5 gap-4 
      justify-content-center bg-gray-200 mb-1 mx-auto mt-3 grid gap-3 grid-cols-1 
       sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 ">
        
            {datas.map((data)=>(
              <div typeof='button' onClick={()=>navagate(`${data.nav}`)} className="d-flex h-75 h-xl-50 
              cursor-pointer items-center m-2  border-0 rounded-4 pt-3 
               gap-4 px-3 shadow-[2px_2px_10px_#bebebe,-8px_-6px_25px_#A1AEB1]  shadow-2xxl  bg-white
                transition-transform hover:-translate-y-1 duration-200  " key={data.id}>
                 <p className={`fs-lg-1 fs-3 text-success ${data.icon}`}></p>
                 <div className="con">
                   <h6 className='fs-5 text-success fw-1'>{data.content}</h6>
                   <p className='text-secondary fw-semibold'>{data.para}</p>
                </div>
              </div>
            ))}
     </div>
    </>
  )
}
