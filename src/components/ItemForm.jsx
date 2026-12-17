import { useState } from 'react'
import { validateItem } from '../utils/validate'

const blank = { title: '', email: '', category: '', description: '' }

export default function ItemForm({ onAdd }) {
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState({})
  console.log('Render: ItemForm')

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const found = validateItem(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    onAdd(form)
    setForm(blank)
  }

  return (
    <form onSubmit={submit} noValidate>
      <label>
        ชื่อรายการ
        <input name="title" value={form.title} onChange={change} />
      </label>
      {errors.title && <p className="error">{errors.title}</p>}
      <label>
        อีเมล
        <input name="email" type="email" value={form.email} onChange={change} />
      </label>
      {errors.email && <p className="error">{errors.email}</p>}
      <label>
        ประเภท
        <select name="category" value={form.category} onChange={change}>
          <option value="">-- เลือก --</option>
          <option>เว็บ</option>
          <option>มือถือ</option>
          <option>IoT</option>
        </select>
      </label>
      {errors.category && <p className="error">{errors.category}</p>}
      <label>
        รายละเอียด
        <textarea name="description" value={form.description} onChange={change} />
      </label>
      {errors.description && <p className="error">{errors.description}</p>}
      <button type="submit">บันทึก</button>
    </form>
  )
}