import { useContext, useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { authContext } from "../context/AuthContext";
import { cartContext } from "../context/CartContext";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/config";
import styles from "./Navbar.module.css";

function NavbarComponent() {
  const { user } = useContext(authContext);
  const { cartCount } = useContext(cartContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setIsOpen(false);
  };

  const closeMobile = () => setIsOpen(false);

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.container}>
          <NavLink to="/" className={styles.navLogo} onClick={closeMobile}>
            <span className={styles.logoIcon}>🛒</span> ShopVerse
          </NavLink>

          <div className={styles.navLinks}>
            <NavLink to="/" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`} end>Home</NavLink>
            <NavLink to="/shop" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}>Shop</NavLink>
            <NavLink to="/categories" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}>Categories</NavLink>
            <NavLink to="/deals" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}>Deals</NavLink>

            {/* Cart */}
            <NavLink to="/cart" className={styles.cartLink}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
            </NavLink>

            {user && (
              <NavLink to="/profile" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}>Profile</NavLink>
            )}
            {user ? (
              <button onClick={handleLogout} className={styles.navCta} style={{ background: "rgba(239,68,68,.9)" }}>Logout</button>
            ) : (
              <NavLink to="/auth" className={styles.navCta}>Sign Up</NavLink>
            )}
          </div>

          <div className={styles.mobileRight}>
            <NavLink to="/cart" className={styles.cartLinkMobile}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
            </NavLink>
            <button className={styles.hamburger} onClick={() => setIsOpen(true)} aria-label="Open menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <div className={`${styles.mobileNav} ${isOpen ? styles.mobileOpen : ""}`}>
        <button className={styles.closeBtn} onClick={closeMobile} aria-label="Close menu">&times;</button>
        <NavLink to="/" onClick={closeMobile}>Home</NavLink>
        <NavLink to="/shop" onClick={closeMobile}>Shop</NavLink>
        <NavLink to="/categories" onClick={closeMobile}>Categories</NavLink>
        <NavLink to="/deals" onClick={closeMobile}>Deals</NavLink>
        <NavLink to="/cart" onClick={closeMobile}>Cart {cartCount > 0 && `(${cartCount})`}</NavLink>
        {user && (
          <NavLink to="/profile" onClick={closeMobile}>Profile</NavLink>
        )}
        {user ? (
          <button onClick={handleLogout} className={styles.mobileLogout}>Logout</button>
        ) : (
          <NavLink to="/auth" onClick={closeMobile}>Sign Up</NavLink>
        )}
      </div>
    </>
  );
}

export default NavbarComponent;
