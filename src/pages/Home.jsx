import { Link } from 'react-router'

export default function Home() {
  return (
    <>
      <h1>เว็บแนะนำโครงการ</h1>
      <p>รวมโครงการของนักศึกษา</p>
      <Link to="/items">ดูรายการโครงการ</Link>
    </>
  )
}