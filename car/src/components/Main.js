import React from 'react'
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import './Main.css'
const Main = () => {

const {id}=useParams();

const navigate =useNavigate();
const [viewId, setViewId] = useState("");
const [data,SetData]=useState([])
const [view,SetView]=useState(null)
// const [get,setGet]=useState([])
useEffect (()=>{
  axios.get(`http://127.0.0.1:8000/carapi/`)
.then((response)=>{
    // alert("data get")
    SetData(response.data)
})

.catch((err)=>{
    alert("error")
    console.log("error",err?.response?.data)
})
  
},[])

const handleDelete =(id)=>{
    if(window.confirm("are u sure to delete data?"))
    {
      
    axios.delete(`http://127.0.0.1:8000/carapi/${id}/`)
    .then((response)=>{
        alert("deletion successfull")
        SetData(prev => prev.filter(data=> data.id !== id));
    })
    .catch((err)=>{
        alert("error in deletion",err.response?.data)
    })
    }
}

const handleUpdate=(id)=>{
    navigate(`/update/${id}/`)
}

const handleView = () => {
  if (!viewId) return alert("Enter Car ID");

  axios.get(`http://127.0.0.1:8000/carapi/${viewId}/`)
    .then((response) => {
      SetView(response.data);
    })
    .catch((err) => {
      console.log(err?.response?.data);
      alert("Car not found");
      SetView(null);
    });
}



  return (
  <div className="parent">
    
   <div clasname="child1">
    
    <table>
        <tr>
            <th>Id</th>
            <th>Make</th>
            <th>Model</th>
            <th>Year</th>
            <th>Price</th>
            <th>Fuel_Type</th>
        </tr>
        {
            data.map((d)=>(
                <tr key={d.id}>
                    <td>{d.id}</td>
                    <td>{d.make}</td>
                    <td>{d.model}</td>
                    <td>{d.year}</td>
                    <td>{d.price}</td>
                    <td>{d.fuel_type}</td>
                    <td><button onClick={()=>{handleUpdate(d.id)}} id='up'>Update</button></td>
                     <td><button onClick={()=>{handleDelete(d.id)}} id='del'>Delete</button></td>
                    

                </tr>
            ))
        }
    </table>

  </div>


  <div classname="child2">
   <h1 className="search">Search by Id</h1>

   <input className="inp" placeholder="Enter Car ID:" value={viewId} onChange={(e) => setViewId(e.target.value)}></input>
   <button onClick={handleView} id="show">View</button>
   
      {view && (
         <div className="view">
            <h3>Vehicle Details</h3>
            <p>Make: {view.make}</p>
            <p>Model: {view.model}</p>
            <p>Year: {view.year}</p>
            <p>Price: {view.price}</p>
            <p>Fuel Type: {view.fuel_type}</p>
         </div>
       )}



</div>

</div>
  )
}

export default Main