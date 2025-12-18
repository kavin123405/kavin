import React, { useState } from 'react'

const State = () => {
    const [count,setCount]=useState(0)
    const [like,setLike]=useState(0)
    const [cool,setCool]=useState(0)
    useState(()=>{
    console.log('count clicked');
  },[count]
)
  return (
    <div>
        <h3>count:{count}</h3>
        <button onClick={()=>setCount(count+1)}>INC</button>
        <button onClick={()=>setCount(count-1)}>DEC</button>
        <h3>like:{like}</h3>
        <button onClick={()=>setLike(like+1)}>👍</button>
        <button onClick={()=>setLike(like-1)}>👎</button>
        <h2>cool:{cool}</h2>
        <button onClick={()=>setCool(cool+1)}>😎</button>
        <button onClick={()=>setCool(cool-1)}>😎</button>
    </div>
  )
}

export default State