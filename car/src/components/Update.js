import React from 'react'
import { useEffect ,useState} from 'react'
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom'
import axios from 'axios';
const Update = () => {


const [value,setValue]=useState({
  name:'',
  gender:'',
  age:'',
  phone:'',
  doctor:'',
  address:''
})
const[update,setUpdate]=useState([])

const {id} =useParams();

const getValue=(e)=>{
  const ename=e.target.name
  const evalue=e.target.value
  setValue({...value,[ename]:evalue})

}  
useEffect(()=>{
axios.get(`http://127.0.0.1:8000/carapi/${id}/`)
.then((response)=>{
  setValue(response.data)
})

.catch((err)=>{
  alert("error in fetching")
  console.log("error",err)
})
},[id])

const handleUpdate=(e)=>{
   e.preventDefault();
   axios.put(`http://127.0.0.1:8000/carapi/${id}/`,value)
  .then((response)=>{
    setUpdate(response.data)
    alert("data updated")
    // setValue((prevData) => prevData.filter((patient) => patient.id !== id));

  })
  .catch((err)=>{
    alert("error in update")
    console.log("error",err)
  })

}

    
  return (
    <div className="pregister">
        
     <form>
      <div className="form-row">
        <label className='label'>Make</label>
        <input type='text' name='make' onChange={getValue} value={value.make} className='input'></input> <br></br>
      </div>


      <div className="form-row">
        <label className='label'>Model</label>
        <input type='text' name='model' onChange={getValue} value={value.model} className='input'></input> <br></br>
      </div>

      <div className="form-row">
        <label className='label'>Year</label>
        <input type='text' name='year' onChange={getValue} value={value.year} className='input'></input><br></br>
      </div>


      <div className="form-row">
        <label className='label'>Price</label>
        <input type='text' name='price' onChange={getValue} value={value.price} className='input'></input><br></br>
      </div> 

      <div className="form-row">
        <label className="label" >Fuel Type</label> 
            <select name="fuel_type" value={value.fuel_type} onChange={getValue} className="input">
            <option value="">-- Select Fuel Type --</option>
            <option value="Petrol">Petrol</option>
            <option value="Disel">Disel</option>
            <option value="Electric">Electric</option>
            <option value="Hybrid">Hybrid</option>
            </select>
      </div>
  

        <button onClick={handleUpdate} id='update'>Update</button>

</form>

    </div>
  )
}

export default Update