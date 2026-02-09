import { useState } from "react";
import { Link } from "react-router-dom";
import { Dropdown } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom'

export default function Navbar() {

  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
    const navData = [

    {id:1,name:"Home",navigate:"/"},
    {id:2,name:"Write",navigate:"/write_diary"}, 
    {id:3,name:"Calender",navigate:"/calender"},
    {id:4,name:"Diaries",navigate:"/diary"},
    {id:5,name:"Folder",navigate:"/folder"},

  
   ];

    const mobileNav = [

    {id:1,name:"Home",navigate:"/"},
    {id:2,name:"Write",navigate:"/write_diary"}, 
    {id:3,name:"Calender",navigate:"/calender"},
    {id:4,name:"Diaries",navigate:"/diary"},
    {id:5,name:"Folder",navigate:"/folder"},
    {id:6,name:"Achieve",navigate:"/achieve"},
    {id:7,name:"Trash",navigate:"/trash"},

    
   ];

  return (
    <nav className="bg-white border-b px-xl-5 sticky top-0 z-50 mx-auto border-gray-200 shadow-md">
      <div className="max-w-7xl mx-auto px-md-3 px-lg-4 ">
        <div className="flex justify-between items-center h-12">

          {/* Logo */}
        <h1 className="text-xl d-block d-md-none font-semibold italic text-gray-800">
            Diary
          </h1>

          {/* Desktop Nav */}

          <div className="hidden md:flex  items-center gap-3 text-gray-600">
           <h1 className="text-xl font-semibold text-gray-800">
            Diary
          </h1>
               
             {navData.map((data,index)=>(
              <h6 className='cursor-pointer  hover:underline decoration-2' key={index} typeof='button' onClick={()=> navigate(`${data.navigate}`)}>{data.name} </h6>
            ))}

             <Dropdown>
              <Dropdown.Toggle variant='light' className='bi bi-three-dots '/>
               <Dropdown.Menu>
                <Dropdown.Item onClick={()=>navigate("/achieve")} className="fw-semibold cursor-pointer  hover:underline decoration-2 ">Achieve</Dropdown.Item>
                <Dropdown.Item onClick={()=>navigate("/trash")} className="fw-semibold cursor-pointer  hover:underline decoration-2 ">Trash</Dropdown.Item>
               </Dropdown.Menu>
            </Dropdown>  
          </div>

         <div className=" d-none d-md-flex items-center gap-2">
            <button onClick={()=>navigate("/login")} type="submit" className="rounded-full bg-cyan-500 px-4 py-1.5 text-sm font-semibold text-white shadow hover:bg-cyan-600">
              Sign In
            </button>
            <button onClick={()=>navigate("/login")} type="submit" className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-semibold text-slate-700 hover:bg-white">
              Sign Up
            </button>
          </div>


          {/* Mobile Icon */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden relative w-8 h-8"
          >
            <span
              className={`absolute w-full h-[2px] bg-gray-700 transition-all duration-300 ${
                open ? "rotate-45 top-4" : "top-2"
              }`}
            />
            <span
              className={`absolute w-full h-[2px] bg-gray-700 transition-all duration-300 top-4 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute w-full h-[2px] bg-gray-700 transition-all duration-300 ${
                open ? "-rotate-45 top-4" : "top-6"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t border-gray-200 px-4 py-1 ">
           {mobileNav.map((data,index)=>(
              <h6 className='cursor-pointer  hover:underline decoration-2' key={index} typeof='button' onClick={()=> navigate(`${data.navigate}`)}>{data.name} </h6>
            ))}
            <hr />
            <h6 className='cursor-pointer  hover:underline decoration-2 text-primary'>Logout </h6>
        </div>
      </div>
    </nav>
  );
}

