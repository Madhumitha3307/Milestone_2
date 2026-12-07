import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    total,
    clearCart
  } = useCart();

  return (
    <main className="cart-page">
      <div className="cart-heading">
        <span className="eyebrow">YOUR SHOPPING BAG</span>
        <h1>My Cart</h1>
        <p>Review your selected products.</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <span>🛍️</span>
          <h2>Your cart is empty!</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/" className="primary-button">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div className="cart-item-info">
                  <h3>{item.title}</h3>

                  <strong>
                    ₹{(item.price * 83).toLocaleString('en-IN', {
                      maximumFractionDigits: 0
                    })}
                  </strong>

                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </div>

            <div className="summary-row grand-total">
              <span>Grand Total</span>
              <strong>
                ₹{(total * 83).toLocaleString('en-IN', {
                  maximumFractionDigits: 0
                })}
              </strong>
            </div>

            <button
              className="primary-button checkout-button"
              onClick={() => alert('Checkout feature coming soon!')}
            >
              Proceed to Checkout
            </button>

            <button className="clear-button" onClick={clearCart}>
              Clear Cart
            </button>

            <Link to="/" className="continue-shopping">
              ← Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}

export default Cart;