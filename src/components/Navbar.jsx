import { useContext } from 'react'
import { NavLink } from 'react-router'
import { StudentContext } from '../context/StudentContext'

export default function Navbar() {
  const student = useContext(StudentContext)
  console.log('Render: Navbar')
  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/items">Items</NavLink>
      <NavLink to="/about">About</NavLink>
      <span>{student.name} ({student.id})</span>
    </nav>
  )
}