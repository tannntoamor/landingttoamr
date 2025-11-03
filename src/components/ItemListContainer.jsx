const ItemListContainer = ({ greeting }) => {
  return (
    <main className="item-list-container">
      <h2>{greeting}</h2>
      <p>
        Esta va a ser la sección donde se va a renderizar el catálogo de productos.
        Por ahora es solo un contenedor de prueba para la Entrega 1.
      </p>
    </main>
  )
}

export default ItemListContainer
