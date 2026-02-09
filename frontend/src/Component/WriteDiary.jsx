import { useState } from "react";
import { Link } from "react-router-dom";
import { Dropdown } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom'
    import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  PenLine,
  Calendar,
  Book,
  Folder,
  Archive,
  Trash2,
  Menu,
  X
} from "lucide-react";

export default function Nav(){

    const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const mobileNav = [
    { name: "Home", path: "/", icon: Home },
    { name: "Write", path: "/write_diary", icon: PenLine },
    { name: "Calendar", path: "/calender", icon: Calendar },
    { name: "Diaries", path: "/diary", icon: Book },
    { name: "Folder", path: "/folder", icon: Folder },
    { name: "Archive", path: "/achieve", icon: Archive },
    { name: "Trash", path: "/trash", icon: Trash2 },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

      const navData = [

    {id:1,name:"Home",navigate:"/"},
    {id:2,name:"Write",navigate:"/write_diary"}, 
    {id:3,name:"Calender",navigate:"/calender"},
    {id:4,name:"Diaries",navigate:"/diary"},
  
   ];


  return (
    <>
     <nav className="bg-white border-b px-xl-5 sticky top-0 z-50 mx-auto border-gray-200 shadow-md">
      <div className="max-w-7xl mx-auto px-4 ">
        <div className="flex justify-between items-center  h-12">

          {/* Logo */}
        <h1 className="text-xl d-block d-md-none font-semibold italic text-gray-800">
            Diary
          </h1>

          {/* Desktop Nav */}

          <div className="hidden md:flex items-center space-x-5 text-gray-600">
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

         <div className=" d-none d-md-flex items-center gap-3">
            <button onClick={()=>navigate("/login")} type="submit" className="rounded-full bg-cyan-500 px-4 py-1.5 text-sm font-semibold text-white shadow hover:bg-cyan-600">
              Sign In
            </button>
            <button onClick={()=>navigate("/login")} type="submit" className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-semibold text-slate-700 hover:bg-white">
              Sign Up
            </button>
          </div>
                  <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b">
        <div className="flex items-center justify-between px-4 h-12">
          <h1 className="text-lg font-semibold italic">Diary</h1>

          <button onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

        <div
        className={`md:hidden fixed top-12 left-0 right-0 bg-white border-b transition-all duration-300 ${
          open ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <nav className="flex flex-col px-4 py-3 space-y-3">
          {mobileNav.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                navigate(item.path);
                setOpen(false);
              }}
              className="flex items-center gap-3 text-sm text-gray-700 hover:text-blue-600"
            >
              <item.icon size={18} />
              {item.name}
            </button>
          ))}

          <hr />

          <button
            onClick={logout}
            className="flex items-center gap-3 text-sm text-red-500"
          >
            <Trash2 size={18} />
            Logout
          </button>
        </nav>
      </div>

      {/* BOTTOM NAV (MOBILE ONLY – MAIN TABS) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t">
        <div className="flex justify-around py-2 text-xs">
          <button onClick={() => navigate("/")}>
            <Home size={20} />
          </button>
          <button onClick={() => navigate("/write_diary")}>
            <PenLine size={20} />
          </button>
          <button onClick={() => navigate("/calender")}>
            <Calendar size={20} />
          </button>
          <button onClick={() => navigate("/diary")}>
            <Book size={20} />
          </button>
          <button onClick={() => setOpen(true)}>
            <Menu size={20} />
          </button>
        </div>
      </nav>

          </div>
          </div> </nav>
    </>
  )
}