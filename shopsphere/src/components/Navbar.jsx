import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Navbar() {

  const { count } = useCart();

  return (
    <header className="navbar">

      {/* Logo */}
      <Link to="/" className="brand">
        <span className="brand-mark">▣</span>
        ShopSphere
      </Link>

      {/* Navigation Links */}
      <nav className="nav-links">

        <NavLink to="/">Home</NavLink>

        <a href="/#categories">Categories</a>

        <a href="/#about">About</a>

        <a href="/#contact">Contact</a>

      </nav>

      {/* Navigation Icons */}
      <div className="nav-actions">

        <Link
          className="icon-link wishlist"
          to="/"
          aria-label="Wishlist"
        >
          ♡
        </Link>

        <Link
          className="icon-link cart-link"
          to="/cart"
          aria-label="Shopping cart"
        >
          🛒

          <span className="cart-count">
            {count}
          </span>

        </Link>

      </div>

    </header>
  );
}

export default Navbar;