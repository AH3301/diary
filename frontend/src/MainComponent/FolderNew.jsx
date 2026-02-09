import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Calendar, Folder, Plus, MoreVertical, Search, PenLine } from "lucide-react";
import Navbar from "./Navbar";
import SearchBar from "../Component/SearchBar";

export default function FolderNew() {
  
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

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
      subtitle: "View All Entries",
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
      subtitle: "View All Entries",
      description: "Browse all your saved diaries",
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

  return (
    <div className="min-h-screen bg-slate-100">

      {/* ================= HEADER ================= */}
      <Navbar/>
      {/* <header className="sticky top-0 z-50 bg-white/80 backdrop-blur shadow-sm">
        
      </header> */}

      {/* ================= MAIN ================= */}
      <main className="mx-auto max-w-7xl px-6 py-10 bg-slate-100">



        {/* Title + Search */}
        
          <div className="mb-4">
            <SearchBar/>
          </div>
        <div className=" flex flex-col px-4 sm:flex-row sm:items-center sm:justify-between">
          
          <div>
            <p className="text-2xl md:text-3xl ps-2 font-semibold text-[#008080]">My Folder</p>       
          </div>
           <button
            onClick={() => navigate("/write")}
            className="flex items-center my-3 gap-2 rounded-full ms-auto bg-gradient-to-r from-cyan-500 to-blue-500 px-2 py-2 px-md-8 py-md-2 text-sm font-semibold
             text-white shadow-lg transition hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Create Folder
          </button>
        
        </div>

        {/* Cards Grid */}
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => navigate(card.route)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white p-4 p-md-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`absolute inset-0 m-1 z-10 bg-gradient-to-r ${card.gradient} opacity-10`} />

                <div className="mb-2 mb-md-5 flex items-center justify-between">
                  <div className="rounded-xl bg-slate-100 p-3">
                    <Icon className="h-5 w-5 text-slate-700" />
                    
                  </div>
               
                  <p className="mt-1 text-sm font-medium text-slate-500 ">{card.subtitle}<span className="cursor-pointer font-bold ps-3">⋮</span></p>
                </div>

                <h3 className="text-lg font-semibold text-slate-800">{card.title}</h3>
                
                <p className="mt-3 text-sm  text-slate-500">{card.description}</p>

                <div className="mt-6 d-none d-md-flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Open</span>
                  <div className={`h-2 w-12 rounded-full bg-gradient-to-r ${card.gradient}`} />
                </div>
              </div>
            );
          })}
        </section>

        {/* CTA */}
        <div className="mt-14 flex justify-center">
          <button
            onClick={() => navigate("/write")}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Write Your First Diary
          </button>
        </div>

      </main>
    </div>
  );
}
