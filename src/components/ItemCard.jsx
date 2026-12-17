export default function ItemCard({ item }) {
  console.log('Render: ItemCard', item.title)
  return (
    <li className="card">
      <h3>{item.title}</h3>
      <p>{item.category} | {item.email}</p>
      <p>{item.description}</p>
    </li>
  )
}