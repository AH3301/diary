import React from "react";
import Navbar from "../MainComponent/Navbar";
import SearchBar from "./SearchBar";
import WorkCalendar from "../MainComponent/WorkCalender";

export default function Calendar(){

       const diaries = [
  { id: 1, title: "Ariharan", date: "10/10/10", color: "bg-emerald-500" },
  { id: 2, title: "LOREM IPSUM", date: "10/10/10", color: "bg-amber-500" },
  { id: 3, title: "LOREM IPSUM", date: "10/10/10", color: "bg-cyan-500" },
  { id: 4, title: "LOREM IPSUM", date: "10/10/10", color: "bg-indigo-500" },
  { id: 5, title: "LOREM IPSUM", date: "10/10/10", color: "bg-emerald-500" },
  { id: 6, title: "LOREM IPSUM", date: "10/10/10", color: "bg-cyan-500" },
];

  return (
    <>
      <Navbar/>

      <div className="main bg-slate-100">

    <div className=" py-3 px-2 mx-2d-block">
       <SearchBar/>
    </div>

     <div className="contain bg-md-slate-500 d-md-flex">

    <div className="calender  m-3">

     <p className="text-3xl d-none d-md-block fw-semibold ps-3 text-[#008080]">My Notes</p>

      <div className="bg-white d-none d-md-flex gap-2 justify-content-start pt-2
                      rounded-4 shadow-md">
             <i className="bi bi-brightness-high-fill text-warning fs-4 "></i>
             {/* <i className="bi bi-moon-stars-fill fs-4 "></i> */}

            <div className="date ">
                <h6 className="text-sm font-semibold ">12:10 AM</h6>
                <p className="text-xs font-semibold">Tuesday/ Dec 2026</p>
            </div>
      </div>
            <WorkCalendar/>
    </div>

 <section className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4 m-3">

              {diaries.map(item => (
                <article
                  key={item.id}
                  className="relative rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                >
                  {/* Color strip */}
                  <span
                    className={`absolute left-0 top-0 h-full w-1 rounded-l-xl ${item.color}`}
                  />

                  <p className="mb-2 fs-md-3 fs-lg-2 text-sm font-semibold text-slate-800">
                    {item.title}
                  </p>

                  <p className="mb-4 text-xs leading-relaxed text-slate-500">
                    adipiscing elit. Non vitae porro labore
                    voluptatibus sequi.
                  </p>

                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{item.date}</span>
                    <span className="cursor-pointer">⋮</span>
                  </div>
                </article>
              ))}
            </section>   
                    
      </div>   
              
      </div>
    </>
  )
}