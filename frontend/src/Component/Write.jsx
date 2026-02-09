import React from "react";
import Navbar from "../MainComponent/Navbar";
import {PageWrapper} from "../Animation/PageWrapper";

export default function WriteDiary() {
  const item = {
    date: "01/01/2026",
  };

  return (
    <PageWrapper>

             <Navbar />
      {/* Page Background */}
      <div className="min-h-screen bg-slate-100 px-3 px-md-4 px-lg-5 py-4 sm:px-6 md:px-10">

        {/* Main Container */}
        <div className="mx-auto flex h-[calc(100vh-5rem)] overflow-hidden rounded-2xl bg-white shadow-xl">

          {/* Sidebar */}
          <aside className="hidden md:w-[200px] lg:w-[280px] border-r border-gray-200 bg-white p-4 md:block">
            <button className="w-full rounded-full bg-cyan-500 py-2 text-sm font-semibold text-white transition hover:bg-cyan-600">
              + New Diary
            </button>

            <div className="mt-5 space-y-3">
              <div className="rounded-lg border border-gray-200 p-3 text-center hover:bg-gray-50">
                <p className="text-base font-semibold text-gray-800">
                  Untitled
                </p>
                <p className="text-xs text-gray-500">{item.date}</p>
              </div>
            </div>
          </aside>

          {/* Editor Section */}
          <main className="flex flex-1 w-full flex-col px-2 py-2 p-md-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div className="mb-4 ps-2 flex items-center justify-between">
              <h6 className="text-sm font-semibold text-gray-700">
                {item.date}
              </h6>

              <button className="rounded-md bg-cyan-500 px-4 py-1.5 text-sm font-semibold
               text-white shadow-md transition hover:bg-cyan-600">
                Save
              </button>
            </div>

            {/* Editor Box */}
            <section className="flex flex-1 flex-col rounded-xl bg-[#f9fafc] p-4 sm:p-6">

              {/* Title */}
              <input
                type="text"
                placeholder="Add a title..."
                autoFocus
                className="mb-4 bg-transparent text-4xl fs-3 font-semibold text-gray-900 outline-none placeholder-gray-400"
              />

              {/* Content */}
              <textarea
                placeholder="It's empty here, let's write something..."
                className="flex-1 w-full resize-none rounded-lg bg-white text-gray-700 outline-none placeholder-gray-400"
              />
            </section>
          </main>
        </div>
      </div>
    </PageWrapper>
  );
}
