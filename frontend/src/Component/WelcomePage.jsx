import React from 'react'
import { useNavigate } from 'react-router-dom'

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className='text-center p-3 rounded-bottom-3 mb-1 bg-gradient-to-br from-gray-100 to-gray-300  '>
        <p className='fs-4 fw-bold'>Hi there, Ariharan</p>
        <p className='text-gray-600 fw-semibold'>Where your thoughts find their reflection, 
          This is Your Private Space to Think, <br /> Write & Reflect your daiy thoughs,emothions,and memories-anytime,anywhere.</p>
    
         <button onClick={()=>navigate("/write_diary")} type="button" 
         className="px-2 p-1 me-2 me-md-4 rounded-pill text-white font-semibold bg-[#2563EB] shadow-md hover:bg-[#1E40AF] transition">
                Write Diary
        </button>
        <button onClick={()=>navigate("/login")} type="submit"
         className="px-4 p-1 rounded-pill bg-white font-semibold shadow-md hover:bg-cyan-600 transition">
                Sign In 
        </button>
    </div>
  )
}

export default WelcomePage