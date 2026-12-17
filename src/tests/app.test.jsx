import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, test, vi } from 'vitest'
import App from '../App'
import ItemForm from '../components/ItemForm'
import { validateItem } from '../utils/validate'

const good = { title: 'ระบบจองห้อง', email: 'a@example.com', category: 'เว็บ', description: 'ระบบจองห้องเรียนออนไลน์' }

test('TC1 ค่าว่างมี error 4 ช่อง', () => {
  const errors = validateItem({ title: '', email: '', category: '', description: '' })
  expect(Object.keys(errors)).toHaveLength(4)
})

test('TC2 อีเมลผิดรูปแบบ', () => {
  expect(validateItem({ ...good, email: 'abc' }).email).toBe('รูปแบบอีเมลไม่ถูกต้อง')
})

test('TC3 ข้อมูลถูกต้องไม่มี error', () => {
  expect(validateItem(good)).toEqual({})
})

test('TC4 กดบันทึกโดยไม่กรอก', async () => {
  const onAdd = vi.fn()
  render(<ItemForm onAdd={onAdd} />)
  await userEvent.click(screen.getByRole('button', { name: 'บันทึก' }))
  expect(screen.getByText('กรุณากรอกชื่อรายการ')).toBeInTheDocument()
  expect(onAdd).not.toHaveBeenCalled()
})

test('TC5 กรอกครบแล้วเรียก onAdd', async () => {
  const user = userEvent.setup()
  const onAdd = vi.fn()
  render(<ItemForm onAdd={onAdd} />)
  await user.type(screen.getByLabelText('ชื่อรายการ'), good.title)
  await user.type(screen.getByLabelText('อีเมล'), good.email)
  await user.selectOptions(screen.getByLabelText(/ประเภท/), good.category)
  await user.type(screen.getByLabelText('รายละเอียด'), good.description)
  await user.click(screen.getByRole('button', { name: 'บันทึก' }))
  expect(onAdd).toHaveBeenCalledWith(good)
})

test('TC6 คลิกเมนู About เปลี่ยนหน้า', async () => {
  render(<MemoryRouter><App /></MemoryRouter>)
  await userEvent.click(screen.getByRole('link', { name: 'About' }))
  expect(screen.getByRole('heading', { name: 'เกี่ยวกับโครงการ' })).toBeInTheDocument()
})