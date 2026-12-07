import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {

  const { addToCart } = useCart();

  return (
    <article className="product-card">

      {/* Product Image */}
      <Link
        to={`/product/${product.id}`}
        className="product-image-wrap"
      >
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </Link>

      {/* Wishlist */}
      <button
        className="heart-button"
        aria-label="Add to wishlist"
      >
        ♡
      </button>

      <div className="product-info">

        {/* Rating */}
        <div className="rating">
          ★ <span>{product.rating?.rate ?? '—'}</span>
          <small>({product.rating?.count ?? 0})</small>
        </div>

        {/* Product Name */}
        <Link
          to={`/product/${product.id}`}
          className="product-title"
        >
          {product.title}
        </Link>

        {/* Price and Button */}
        <div className="product-bottom">

          <strong>
            ₹{(product.price * 83).toLocaleString('en-IN', {
              maximumFractionDigits: 0
            })}
          </strong>

          <button
            className="add-small"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;