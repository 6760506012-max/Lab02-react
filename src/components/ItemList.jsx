import ItemCard from './ItemCard'

export default function ItemList({ items }) {
  return (
    <ul className="list">
      {items.map((item) => <ItemCard key={item.id} item={item} />)}
    </ul>
  )
}