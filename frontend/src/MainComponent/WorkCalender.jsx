import { useState } from "react";
import Navbar from "./Navbar";

const WEEK_DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];



export default function WorkCalendar() {

  /* ---------- STATE ---------- */
  const today = new Date();

  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  /* ---------- KEY VALUES ---------- */
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  /* ---------- KEY FUNCTIONS ---------- */

  // 🔹 Days in current month (Leap year auto handled)
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // 🔹 First weekday of the month (கிழமை)
  const firstDayIndex = new Date(year, month, 1).getDay();

  // 🔹 Previous Month Button
  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  // 🔹 Next Month Button
  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  return (
    <>

    <div className=" bg-white p-2 mt-3 mt-md-5 p-lg-4 rounded-xl shadow ">

      {/* HEADER */}
      
      <div className="flex justify-between items-center mb-2">
        <button onClick={prevMonth}><i className="bi bi-caret-left-fill"></i></button>

        <h6 className="font-semibold">
          {currentDate.toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
        </h6>

        <button onClick={nextMonth}><i className="bi bi-caret-right-fill"></i></button>
      </div>

      {/* WEEK DAYS */}
      <div className="grid grid-cols-7 text-center  text-gray-500">
        {WEEK_DAYS.map((day) => (
          <h6 className="p-2" key={day}>{day}</h6>
        ))}
      </div>

      {/* DAYS */}
      <div className="grid grid-cols-7 mt-2">

        {/* Empty boxes before first day */}

        {Array.from({ length: firstDayIndex }).map((_, i) => (
          <div key={i}></div>
        ))}

        {/* Month days */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;

          return (
            <div
              key={day}
              className="h-10 flex items-center fw-semibold justify-center rounded-5 hover:bg-gray-200">
              {day}
            </div>
          );
        })}
      </div>
    </div>
    </>
  );
}
