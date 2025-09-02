import React from 'react'
import axios from 'axios';
import { useEffect, useState } from "react";
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import './Add.css'
const Add = () => {

const [input, setInput] = useState({
    make: "",
    model: "",
    year: "",
    price: "",
    fuel_type: "",
  });
  

const getValue=(e)=>{
  const ename=e.target.name
  const evalue=e.target.value
  setInput({...input,[ename]:evalue})
}
const handleRegister=(e)=>{
  e.preventDefault();
  axios.post(`http://127.0.0.1:8000/carapi/`,input)
  .then((response)=>{
    alert("data registerd")
    console.log(response.data)
  })

  .catch((err)=>{
    console.log("error",err?.response?.data)
    alert("error in register",err)
  })
} 

  return (
    <div className="pregister">

     <form>
  
  <div className="form-row">
  <label className='label'>Make</label>
  <input type='text' name='make' onChange={getValue}  className='input'></input> <br></br>
   </div>

   <div className="form-row">
  <label className='label'>Model</label>
  <input type='text' name='model' onChange={getValue}  className='input'></input> <br></br>
  </div>

  <div className="form-row">
  <label className='label'>Year</label>
  <input type='text' name='year' onChange={getValue}  className='input'></input><br></br>
</div>



  <div className="form-row">
  <label className='label'>Price</label>
  <input type='text' name='price' onChange={getValue}  className='input'></input><br></br>
  </div>


  <div className="form-row">
    <label className="label" >Fuel Type</label>
        <select name="fuel_type" onChange={getValue} className='input'>
          <option value="">-- Select Fuel Type --</option>
          <option value="Petrol">Petrol</option>
          <option value="Disel">Disel</option>
          <option value="Electric">Electric</option>
          <option value="Hybrid">Hybrid</option>
        </select>  <br></br>
  </div>
  

  <button onClick={handleRegister} id='update'>Add</button>

</form>


    </div>
  )
}

export default Add