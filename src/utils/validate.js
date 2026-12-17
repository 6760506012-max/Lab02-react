export function validateItem({ title, email, category, description }) {
  const errors = {}
  if (!title.trim()) errors.title = 'กรุณากรอกชื่อรายการ'
  if (!email.trim()) errors.email = 'กรุณากรอกอีเมล'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'รูปแบบอีเมลไม่ถูกต้อง'
  if (!category) errors.category = 'กรุณาเลือกประเภท'
  if (description.trim().length < 10) errors.description = 'รายละเอียดต้องมีอย่างน้อย 10 ตัวอักษร'
  return errors
}