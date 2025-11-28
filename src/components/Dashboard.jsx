
import React, { useState } from 'react'
import axios from 'axios'
import Product from './product'
import { useEffect } from 'react'
const Products = () => {
    const [data,setData] = useState([])
    const url="http://fakestoreapi.com/products"
   useEffect(()=>{
    const fetchData = async ()=>{
        try{
            const response = await axios.get(ur1)
            setData(response.data.data)

        }catch (error){ 
        
            console.error(error)
        }
    }
    fetchData()

},[] )



  return (
    <div>
    Dashboard
      
    </div>
  )
}

export default Dashboard

