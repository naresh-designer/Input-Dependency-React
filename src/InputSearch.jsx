import React, { useEffect, useState } from 'react'

const InputSearch = () => {
    const[datas,setDatas]=useState(null)
    const[userId, setUserId] = useState(1)

    useEffect(()=>{
        const fetchData = async () =>{
            const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
            const data = await res.json()
            setDatas(data);
        }
        fetchData()
    },[userId])

  return (
    <>
    <h1>Data Fetahing with dependency</h1>
    <label>User Id</label>
    <input type='number' value={userId} onChange={(e)=>setUserId(Number(e.target.value))}/>

    {datas && (
        <div>
            <h2>User Details</h2>
            <pre>{JSON.stringify(datas, null, 2)}</pre>
        </div>
    )}
    </>
  )
}

export default InputSearch