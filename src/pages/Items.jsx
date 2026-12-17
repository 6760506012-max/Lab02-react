import { useSearchParams } from 'react-router'
import ItemForm from '../components/ItemForm'
import ItemList from '../components/ItemList'
import StatusMessage from '../components/StatusMessage'
import { useItems } from '../hooks/useItems'

export default function Items() {
  const [params] = useSearchParams()
  const { items, loading, error, addItem } = useItems(params.get('demo'))

  if (loading) return <StatusMessage type="loading" text="กำลังโหลด..." />
  if (error) return <StatusMessage type="error" text={error} />

  return (
    <>
      <h1>รายการโครงการ</h1>
      <ItemForm onAdd={addItem} />
      {items.length === 0
        ? <StatusMessage type="empty" text="ยังไม่มีรายการ ลองเพิ่มรายการแรก" />
        : <ItemList items={items} />}
    </>
  )
}