import React from 'react'
import { useState } from 'react';
import SearchBar from './SearchBar'
import Navbar from '../MainComponent/Navbar';
import { PageWrapper } from '../Animation/PageWrapper';
import { useNavigate } from "react-router-dom";
import { BookOpen, Calendar, Folder, Plus, MoreVertical, Search, PenLine } from "lucide-react";

const Diary = () => {
    const [diary,setDiary] = useState(false);
    const [search,setSearch] = useState("");

    const steps = [
      "bg-yellow-400" ,"bg-indigo-400" ,"bg-green-400",  "bg-teal-400"
    ];

     const cards = [
    {
      id: 1,
      title: "Write Story",
      subtitle: "10/10/10",
      description: "Start writing a new diary entry",
      route: "/write",
      gradient: "from-indigo-500 to-purple-500",
      icon: PenLine,

    },
    {
      id: 2,
      title: "My Diaries",
       subtitle: "10/10/10",
      description: "Browse all your saved diaries",
      route: "/diaries",
      gradient: "from-cyan-500 to-blue-500",
      icon: BookOpen,
    },
        {
      id: 5,
      title: "Write Story",
      subtitle: "10/10/10",
      description: "Start writing a new diary entry",
      route: "/write",
      gradient: "from-indigo-500 to-purple-500",
      icon: PenLine,
    },
    {
      id: 6,
      title: "My Diaries",
      subtitle: "10/10/10",
      description: "Browse all your saved diaries ",
      route: "/diaries",
      gradient: "from-cyan-500 to-blue-500",
      icon: BookOpen,
    },
    {
      id: 3,
      title: "Write Entry",
      subtitle: "Start Journaling",
      description: "Capture today's thoughts",
      route: "/write",
      gradient: "from-emerald-500 to-teal-500",
      icon: PenLine,
    },
    {
      id: 4,
      title: "My Diaries",
      subtitle: "View All Entries",
      description: "Access diary archive",
      route: "/diaries",
      gradient: "from-orange-500 to-amber-500",
      icon: Folder,
    },
  ];

    const filteredCards = cards.filter((card) =>
    card.title.toLowerCase().includes(search.toLowerCase())
  );


    const filterByDiary = [
      "Today","This Week"
   ];
  return (
    <>

    <Navbar/>
   <PageWrapper>

    <div className="diary container-fuild bg-slate-100 pt-2 p-3 p-md-5 pt-4 mx-auto ">

    <SearchBar/>
    
     {/* diary_Heading */}
     <div className="diary_Heading d-grid w-100 px-2 ps-md-5 mx-auto ">

      {!diary && 
          <><div className="my-3 flex items-center justify-between">
                <p className="text-3xl mb-0 font-semibold  text-[#008080]">
                  Recent Diary
                </p>
              </div>
              <div className="contain  d-flex gap-2 gap-md-4 mb-2">
                  {filterByDiary.map((data, index) => (
                    <button key={index} className="text-cyan-600 cursor-pointer font-medium hover:underline decoration-1.5">{data}</button>
                  ))}
                  <button className="text-cyan-600 d-none d-md-block font-medium cursor-pointer hover:underline decoration-1.5">This Month</button>
                   <button
                   onClick={() => navigate("/write")}
                   className="flex items-center  gap-1 rounded-full ms-auto bg-gradient-to-r from-cyan-500 
                   to-blue-500 px-2 py-1 px-md-8 py-md-2 text-sm font-semibold
                    text-white shadow-lg transition hover:opacity-90"
                 >
                   <Plus className="h-4 w-4" />
                   Create
                 </button>
                </div></> 
      }
     </div>
     
     {/* ----heading---- */}

     {/* diaryBox */}

      {diary ? 
      <div className='text-center mt-5 min-vh-100'>
       <h1 className='text-center text-3xl fw-bold  text-[#008080]'>No Recent Diary!</h1> 
            <button type="submit" className="px-2 m-auto  rounded-pill text-white p-1 font-semibold border-2 border-white m-2 bg-[#2563EB] shadow-md hover:bg-[#1E40AF] transition">
                Write Your First Diary
            </button>
            </div>:

     <section className="grid grid-cols-1 gap-6 mt-3 p-md-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => navigate(card.route)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white p-4 p-md-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
              
               <div className={`absolute inset-0 m-1 z-10 bg-gradient-to-r ${card.gradient} opacity-10`} />

                <div className="mb-2 mb-md-3 flex items-center justify-between rounded-5 ">
                  <div className="rounded-xl bg-slate-100 p-2 p-md-3">
                    <Icon className="h-5 w-5 text-slate-700" />
                  </div>
                  <div>
                    
                  <p className="mt-1 text-sm font-medium text-slate-500 ">{card.subtitle}<span className="cursor-pointer font-bold ps-3">⋮</span></p>
                  </div>
                 
                </div>

                <h3 className="text-lg font-semibold text-slate-800">{card.title}</h3>
             
                <p className="mt-3 text-sm text-slate-500">{card.description}</p>

                <div className="mt-6 d-none d-md-flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Open</span>
                  <div className={`h-2 w-12 rounded-full bg-gradient-to-r ${card.gradient}`} />
                </div>
              </div>
            );
          })}
        </section>
        }

     {/* ----diaryBox--- */}

    </div> 
    </PageWrapper>
    </>
  )
}

export default Diary