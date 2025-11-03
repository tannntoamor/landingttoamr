import CartWidget from './CartWidget'

const NavBar = () => {
  return (
    <header className="navbar">
      <div className="navbar__logo">
        <h1>Tanto Amor</h1>
      </div>

      <nav className="navbar__links">
        <a href="#">Inicio</a>
        <a href="#">Tienda</a>
        <a href="#">Nosotrxs</a>
        <a href="#">Contacto</a>
      </nav>

      <CartWidget />
    </header>
  )
}

export default NavBar
