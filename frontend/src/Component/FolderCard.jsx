import React from "react";
import { useState } from "react";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function MyVerticallyCenteredModal(props) {
  return (
    
    <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      className="overlay position-fixed top-0 left-0 h-100 w-100 
            d-flex justify-content-center align-items-center"
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          New Folder
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
       <input type="text" placeholder="New folder"  className=" m-2 ms-4 me-5  p-1 rounded-2 border-1 border-gray-500" autoFocus/>                
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={props.onHide}>Close</Button>
        <Button>Ok</Button>
      </Modal.Footer>
    </Modal>
  );
}

const FolderCard = ({ title }) => {

      const [createFolder,setCreateFolder] =useState(false)

     const today = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

     const folders = [
    { name: 'Trip', color: '#eccb47ff',text:'#3A3A3A',date:'#6B7280'},
    { name: 'Exam Time', color: '#eccb47ff',text:'#3A3A3A',date:'#6B7280'},
    { name: 'Exam Time', color: '#eccb47ff',text:'#3A3A3A',date:'#6B7280'}
    ];

   const filterByDiary = [
  "Today","This Week","This Month"
]

  return (
  <>

<div className="main w-75">

  {/* Folder Heading */}
 <div className="contain d-grid">
  
 <p className="ps-2 font mb-2 text-3xl fw-semibold text-[#008080] ">Recent Folders</p>
<div className="container d-flex gap-3 mb-2">
  {
    filterByDiary.map((data,index)=>(
      <h6 key={index} className="text-secondary cursor-pointer hover:underline decoration-2 ">{data}</h6>
    ))
  }  
   <h6 className="text-secondary ms-auto cursor-pointer hover:underline decoration-2 ">View All</h6>
  </div>
    
 </div>

  {/* Folder  */}

  <div className="d-flex flex-wrap  align-items-center ">

     {folders.map((folder, index) => (
      
    <div className="contain " key={index}>
      {/* Head */}

    <div  className="relative mt-4 w-40 ms-3 rounded-3 shadow-md cursor-pointer transition-transform hover:-translate-y-1 duration-300" style={{ backgroundColor: folder.color }}>
      <div className="absolute -top-4 left-0 w-27 h-8 rounded-t-xl z-10 " style={{ backgroundColor: folder.color }}></div>
      <div className="p-2 h-24 shadow-lg relative mt-2">

      {/* Body     */}

      <div className="flex items-center justify-around mt-1">
          <span style={{ color: folder.date}} className="text-sm ">{today}</span>
          <span><i className="bi bi-three-dots"></i></span>
      </div>
       <p style={{ color: folder.text}} className="fw-semibold text-center p-4">{folder.name}</p>


     </div>
    </div>
    </div>
    
    ))}

    {/* Create New folder */}
    <span className="border-1 text-center  border-dashed p-3 ms-5 h-20 rounded-4 cursor-pointer hover:bg-gray-300 transition " onClick={(()=>setCreateFolder(true))}><i className="bi bi-file-earmark "></i> New </span>
         <MyVerticallyCenteredModal
        show={createFolder}
        onHide={() => setCreateFolder(false)}
      />

  </div>
  
</div>
   </>
  );
};


export default FolderCard;
