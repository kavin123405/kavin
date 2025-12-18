import React from 'react'
import Form from '../hooks/Form'
import State from '../hooks/State'
import User from '../components/User'

const Home = () => {
  return (
    <div>
      <h1>App</h1>
      <User name="KRAKEN" age={19}/>
      <Form/>
      <State/>
    </div>
  )
}

export default Home