function P({ nombre, contenido }) {
  return (
  <>
<p><strong>{nombre}:</strong> {contenido || "N/A"}</p>
  </>)
}
export default P;