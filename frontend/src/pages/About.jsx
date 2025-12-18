import React, { useEffect, useState } from 'react'

const About = () => {
  const [user,setUser]=useState([])
  useEffect(()=>{
    const fetchUsers=async()=>{
      const res=await fetch('https://jsonplaceholder.typicode.com/users')
      const data=await res.json();
       setUser(data);
    }
    fetchUsers()
  },[])
  return (
    <div>
      <h1>useEffect example</h1>
      <ol>
        {user.map((user)=>(
          <li>{user.name}</li>
        ))}
      </ol>
    </div>
  )
}

export default About