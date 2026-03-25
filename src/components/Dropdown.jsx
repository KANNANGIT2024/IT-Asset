import React, { useState } from 'react'

function Dropdown() {
    const [value , setvalue] = useState("")
   const handleChange=(e)=>{
        setvalue(e.target.value)
    }
  return (
    <div>
   <h2>It Asset </h2>
 <h2>Add New Asset</h2>
 <input 

 placeholder='name'
 value={value}
 onChange={handleChange}
 />
    </div>
  )
}

export default Dropdown