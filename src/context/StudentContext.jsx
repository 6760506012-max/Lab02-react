import { createContext } from 'react'

export const StudentContext = createContext(null)

export function StudentProvider({ children }) {
  const student = { name: 'นูรฟาติน บ่อสู', id: '6760506012' }
  return <StudentContext.Provider value={student}>{children}</StudentContext.Provider>
}