import React, { useState } from 'react'

const Comp = () => {

    const [item, setItems] = useState([]);
    const [name, setName] = useState("");

    const handleSubmit = () =>{
       
        setItems([
            ...item,
            name
        ])

        console.log(item);
        setName("");
    }

  return (
    <>
    <div>Comp</div>
    <input type="text" value={name} onChange={(e)=> setName(e.target.value)} />
    <button onClick={handleSubmit}>Add Task</button>
    <ul>
    {item.map((task,index) => (
        <>
        <li key={index}>{task}</li>
        </>
    ))}
    </ul>
    </>

  )
}

export default Comp