import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { cartContext } from "../context/CartContext";
import styles from "./Cart.module.css";

function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useContext(cartContext);
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <section className={styles.cartPage}>
        <div className={styles.container}>
          <div className={styles.emptyCart}>
            <div className={styles.emptyIcon}>🛒</div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything yet. Start exploring our products!</p>
            <button className={styles.btnPrimary} onClick={() => navigate("/shop")}>Continue Shopping</button>
          </div>
        </div>
      </section>
    );
  }

  const shipping = cartTotal > 499 ? 0 : 49;
  const total = cartTotal + shipping;

  return (
    <section className={styles.cartPage}>
      <div className={styles.container}>
        <h1 className={styles.title}>Shopping <span className={styles.gradientText}>Cart</span></h1>
        <div className={styles.cartLayout}>
          <div className={styles.cartItems}>
            {cart.map(item => (
              <div key={item.id} className={styles.cartItem}>
                <img src={item.image} alt={item.name} className={styles.itemImg} />
                <div className={styles.itemInfo}>
                  <h3>{item.name}</h3>
                  <p className={styles.itemCat}>{item.category}</p>
                  <div className={styles.itemPrice}>₹{item.price.toLocaleString("en-IN")}</div>
                </div>
                <div className={styles.qtyControl}>
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className={styles.itemTotal}>₹{(item.price * item.quantity).toLocaleString("en-IN")}</div>
                <button className={styles.removeBtn} onClick={() => removeFromCart(item.id)} aria-label="Remove">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                </button>
              </div>
            ))}
          </div>
          <div className={styles.cartSummary}>
            <h3>Order Summary</h3>
            <div className={styles.summaryRow}><span>Subtotal</span><span>₹{cartTotal.toLocaleString("en-IN")}</span></div>
            <div className={styles.summaryRow}><span>Shipping</span><span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span></div>
            {shipping === 0 && <div className={styles.freeShip}>🎉 You qualify for free shipping!</div>}
            <div className={styles.divider}></div>
            <div className={`${styles.summaryRow} ${styles.totalRow}`}><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></div>
            <button className={styles.checkoutBtn}>Proceed to Checkout</button>
            <button className={styles.continueBtn} onClick={() => navigate("/shop")}>Continue Shopping</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cart;
