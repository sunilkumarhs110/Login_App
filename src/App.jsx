import React, { useState } from 'react'
import './App.css'
import Success from './pages/success.jsx'
import Failure from './pages/failure.jsx'

export default function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState(0)

  const handleSubmit = (event) => {
    event.preventDefault()
    alert(`Welcome, ${username}!`)
    if (password === '123') {
      setStatus(1)
    } else {
      setStatus(2)
    }
  }

  if (status === 1) return <Success username={username} />
  if (status === 2) return <Failure username={username} />


  return (
    <>
      <h1>Login App</h1>
      <form onSubmit={handleSubmit}>
        <label>Username: </label>
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
        <br />
        <label>Password : </label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <br />
        <button type="submit">LOGIN</button>
      </form>
    </>
  )
}
