import React from "react";
import { useNavigate } from "react-router-dom";


const diaryList = [
  { id: 1, title: "Lorem Ipsum", color: "bg-yellow-400" },
  { id: 2, title: "Lorem Ipsum", color: "bg-indigo-400" },
  { id: 3, title: "Lorem Ipsum", color: "bg-green-400" },

];

export default function LandingContent() {

          const filterByDiary = [
       "Today","This Month"
     ];

  const navigate = useNavigate();

  return (
    <div className="bg-md-slate-200  px-md-3 py-md-3 px-4 ">
      <div className="mx-auto max-w-7xl space-y-10">

        {/* HERO SECTION */}
        <section className="rounded-md-xl mb-0 bg-white p-4 shadow-md-md text-center">
          <h1 className="mb-3 text-3xl font-bold text-[#111827]">
            Hi there, Ariharan 👋
          </h1>
          <p className="mx-auto max-w-2xl text-[#6b7280]">
            Where your thoughts find reflection. This is your private space to
            write, reflect, and relive your memories anytime, anywhere.
          </p>

          <div className="mt-6 flex justify-center gap-4">
            <button
              onClick={() => navigate("/write")}
              className="rounded-md bg-cyan-500 p-2 px-md-6 py-md-2 text-sm font-semibold text-white shadow hover:bg-cyan-600 transition"
            >
              Write Diary
            </button>

            <button
              onClick={() => navigate("/login")}
              className="rounded-md border border-gray-300 px-6 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition"
            >
              Sign In
            </button>
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section className="grid bg-white grid-cols-1 px-md-2 mb-0 gap-6 md:grid-cols-3 ">
        
          <QuickCard
           icon='bi bi-journal-plus'
            title="My Folder"
            subtitle="View Folder"
            onClick={() => navigate("/folder")}

          />
          <QuickCard
            icon='bi bi-card-text'
            title="My Diaries"
            subtitle="View All Entries"
            onClick={() => navigate("/diaries")}
          />
          <QuickCard
          icon='bi bi-calendar-date'
            title="Calendar"
            subtitle="View by Date"
            onClick={() => navigate("/calendar")}
          />
        </section>

        {/* RECENT DIARY */}
        <section className="rounded-xl  bg-white p-md-3 shadow-md-md">
          <div className="mb-md-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold pt-5 p-3 text-[#111827]">
              Recent Diary
            </h2>        
          </div>
           <div className="contain d-flex gap-2 gap-md-4 mb-3">
         {
              filterByDiary.map((data,index)=>(
              <button key={index} className="text-cyan-600 cursor-pointer font-medium hover:underline decoration-1.5">{data}</button>
              ))
            } 
            <button className="text-cyan-600 d-none d-md-block font-medium cursor-pointer hover:underline decoration-1.5">This Month</button>
            <button className="text-cyan-600 font-medium ms-auto text-sm me-2 me-lg-5 cursor-pointer hover:underline decoration-1.5 " onClick={()=>navigate("/diary")}>View All</button>
       </div> 

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {diaryList.map((item) => (
              <DiaryCard key={item.id} item={item} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

function QuickCard({ title, subtitle, onClick,icon }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer rounded-xl p-6 bg-gray-100 mt-2 shadow-md transition hover:-translate-y-1 hover:shadow-lg hover:bg-gradient-to-r from-cyan-100 to-blue-100"
    >
      <p className={` fs-3 text-success float-left me-3 ${icon}`} ></p>
      <h3 className="text-lg h4 font-semibold text-[#111827]">{title}</h3>
      <p className="mt-1 text-sm text-[#6b7280]">{subtitle}</p>
    </div>
  );
}

function DiaryCard({ item }) {
  return (
    <div className="relative rounded-xl bg-gray-100 p-6 shadow-sm transition  hover:-translate-y-1 hover:shadow-lg hover:shadow-md">
      
      {/* Color Bar */}
      <div className={`absolute left-0 top-0 h-full w-1 rounded-l-xl ${item.color}`} />

      <h4 className="mb-2 text-lg font-semibold text-[#111827]">
        {item.title}
      </h4>

      <p className="text-sm text-[#6b7280]">
        Adipiscing elit. Non vitae porta lobortis. Ea
        adipiscing elit non vitae.
      </p>
    </div>
  );
}


// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom';

// const LandingContent = () => {

//     const [diary,setDiary] = useState(false);
//     const navigate = useNavigate();

//         const steps = [
//   { id: "01", title: "Lorem Ipsum", color: "bg-yellow-400" ,bg:"bg-yellow-100"},
//   { id: "02", title: "Lorem Ipsum", color: "bg-indigo-400",bg:"bg-indigo-100" },
//   { id: "03", title: "Lorem Ipsum", color: "bg-green-400",bg:"bg-green-100" },
//   { id: "04", title: "Lorem Ipsum", color: "bg-yellow-400" ,bg:"bg-yellow-100"},
//   { id: "05", title: "Lorem Ipsum", color: "bg-indigo-400",bg:"bg-indigo-100" },
//   { id: "06", title: "Lorem Ipsum", color: "bg-green-400",bg:"bg-green-100" },
//     ];

//        const filterByDiary = [
//       "Today","This Month"
//       ];
//   return (
//     <>

//       <div className="contain d-grid px-1 rounded-3 pt-2 bg-gradient-to-t from-gray-100 to-gray-300">

//              {/* diary_Heading */}
//      <div className="diary_Heading d-grid w-100 ps-2 ps-md-5 mx-auto ">
//         <p className="mb-2 mb-md-3 text-3xl fw-semibold  text-[#008080]">Recent Diary</p>

//       <div className="contain d-flex gap-2 gap-md-4 mb-2">
//            {
//              filterByDiary.map((data,index)=>(
//              <h6 key={index} className="text-secondary text-secondary cursor-pointer hover:underline decoration-2">{data}</h6>
//              ))
//            } 
//            <h6 className="text-secondary d-none d-md-block text-secondary cursor-pointer hover:underline decoration-2">This Month</h6>
//           <h6 className="text-secondary ms-auto me-2 me-lg-5 cursor-pointer hover:underline decoration-2 " onClick={()=>navigate("/diary")}>View All</h6>
//       </div>

//      </div>
//      {/* ----heading---- */}
        
//       {diary ? <div className='d-grid'>
//        <h1 className='text-center text-3xl fw-bold text-[#008080]'>No Recent Diary!</h1> 
//             <button type="submit" className="px-2  m-auto rounded-pill text-white p-1 font-semibold border-2 border-white 
//             m-2 bg-[#2563EB] shadow-md hover:bg-[#1E40AF] transition">
//                 Write Your First Diary
//             </button>
//             </div>:

//         <div className="w-100 grid gap-3 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols- mt-2 pt-2 rounded-4 ]">

//           {steps.map((data,index)=>(
//              <div className=" content w-100 transition-transform hover:-translate-y-2 duration-300 
//                     bg-white rounded-xl shadow-lg overflow-hidden" key={index} >
//                 <div className={`h-3 ${data.color}`}></div>
//                 <div className={`diaryList  text-center px-2`}>
//                     <p className='text-md font-semibold text-gray-500 uppercase mt-2'>{data.title}</p>
//                     <p className="text-sm text-gray-400 mt-3 leading-relaxed">adipisicing elit. Non vitae porro labore voluptatibus.
//                          Ea ...</p>
//                 </div>
//              </div>
//         ))}      

//        </div>
//       }
//       </div>
//     </>
//   )
// }

// export default LandingContent

