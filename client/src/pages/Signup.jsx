import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { doSignup } from '../api'

export default function Signup({ setUser }){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault(); setErr('')
    try{
      const res = await doSignup({ email, password, name })
      setUser(res.user)
      localStorage.setItem('user', JSON.stringify(res.user))
      nav('/')
    }catch(e){ setErr('Signup failed (maybe user exists)') }
  }

  return (
    <form className="auth" onSubmit={submit}>
      <h2>Create account</h2>
      {err && <div className="error">{err}</div>}
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn">Signup</button>
    </form>
  )
}
