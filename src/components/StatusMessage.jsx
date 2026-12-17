export default function StatusMessage({ type, text }) {
  return <p role="status" className={`status ${type}`}>{text}</p>
}