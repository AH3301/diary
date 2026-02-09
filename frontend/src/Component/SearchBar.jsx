

export default function SearchBar() {
  return (
   <>
    <div className=" items-center space-x-3 md:w-100 mx-auto  mb-2
          flex-1
          rounded-full
          bg-white
          px-6
          py-2
          text-gray-400
          placeholder-gray-400
          shadow-md">
      {/* Input */}

         
      <i className="bi bi-search"></i>
      <input
        type="text"
        placeholder="Search..."
        className="focus:outline-none w-75
        "/>
      
    </div>

    
   </> 
   
  );
}
