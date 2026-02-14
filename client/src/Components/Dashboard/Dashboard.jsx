import React, { useState,useEffect } from 'react'
import './DashBoard.css'
import tutorial from '../../assets/tutorial.gif'
import axios from "axios"
import StatsDisplay from './Statsdisplay'



const DashBoard = () => {
  const [file,setFile]=useState(null)
  const [loading,setLoading]=useState(false)
  const [data,setData]=useState(null)

  useEffect(() => {
  if (data) {
    console.log("Updated data:", data)
  }
}, [data])

  const handleUpload=async()=>{
     if (!file) {
      alert("Please select a zip file first.")
      return
    }
    const formData= new FormData()
    formData.append("file",file)
     try {
      setLoading(true)

      const response = await axios.post(
        "http://localhost:8080/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      )
      setData(response.data)  
  
      alert("Upload successful!")

    } catch (error) {
      console.error(error)
      alert("Upload failed.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
    {! data ? (
    <div className='center'>
<h1>Get you letterboxd stats!</h1>
<img id="Limg" src={tutorial} alt="tutorial"></img>
             
    <input type="file" id="avatar" name="avatar" accept=".zip" onChange={(e)=>{setFile(e.target.files[0])}} />
    <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Start"}
      </button>
    
  
    </div>
    
    ) : (

<StatsDisplay stats={data.stats} name={data.name} />
    
  )}
  </>
)}

export default DashBoard
