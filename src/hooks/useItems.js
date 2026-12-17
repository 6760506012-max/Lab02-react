import { useEffect, useState } from 'react'

const sample = [
  { id: 1, title: 'ระบบจองห้องเรียน', email: 'room@example.com', category: 'เว็บ', description: 'จองห้องเรียนออนไลน์' },
  { id: 2, title: 'เครื่องรดน้ำอัตโนมัติ', email: 'farm@example.com', category: 'IoT', description: 'รดน้ำตามความชื้นของดิน' },
]

export function useItems(demo) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (demo === 'loading') return // ค้างสถานะโหลดไว้ให้แคป
    const timer = setTimeout(() => {
      if (demo === 'error') setError('โหลดข้อมูลไม่สำเร็จ กรุณาลองใหม่')
      else setItems(demo === 'empty' ? [] : sample)
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [demo])

  const addItem = (item) => setItems((prev) => [...prev, { ...item, id: Date.now() }])

  return { items, loading, error, addItem }
}