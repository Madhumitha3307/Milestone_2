import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Product not found');
        }
        return response.json();
      })
      .then(data => setProduct(data))
      .catch(() => setError('Unable to load product details.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;

  if (error || !product) {
    return (
      <div className="message-state">
        <h2>Product not found</h2>
        <Link to="/" className="primary-button">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <main className="details-page">
      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      <div className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <span className="eyebrow">
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <div className="rating">
            ★ {product.rating?.rate}
            <small> ({product.rating?.count} reviews)</small>
          </div>

          <h2 className="details-price">
            ₹{(product.price * 83).toLocaleString('en-IN', {
              maximumFractionDigits: 0
            })}
          </h2>

          <h3>Product Description</h3>
          <p>{product.description}</p>

          <div className="quantity-control">
            <button
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
            >
              −
            </button>

            <span>{quantity}</span>

            <button onClick={() => setQuantity(q => q + 1)}>
              +
            </button>
          </div>

          <button
            className="primary-button details-add"
            onClick={() => addToCart(product, quantity)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;