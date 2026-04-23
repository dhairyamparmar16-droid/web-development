import { useState, useContext, useCallback } from "react";
import { cartContext } from "../context/CartContext";
import { products, categories } from "../../data/productsData";
import styles from "./Shop.module.css";

function Shop() {
  const { addToCart, toggleWishlist, wishlist } = useContext(cartContext);
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [addedMap, setAddedMap] = useState({});

  const filtered = activeCategory === "All" ? products : products.filter(p => p.category === activeCategory);
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "low") return a.price - b.price;
    if (sortBy === "high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  const handleAdd = useCallback((product) => {
    addToCart(product);
    setAddedMap(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAddedMap(prev => ({ ...prev, [product.id]: false })), 1500);
  }, [addToCart]);

  const renderStars = (r) => Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < Math.floor(r) ? styles.starFilled : styles.starEmpty}>★</span>
  ));

  return (
    <section className={styles.shopPage}>
      <div className={styles.container}>
        <div className={styles.shopHeader}>
          <h1>Our <span className={styles.gradientText}>Products</span></h1>
          <p>Browse our complete collection of premium products</p>
        </div>
        <div className={styles.filters}>
          <div className={styles.categoryFilters}>
            <button className={`${styles.filterBtn} ${activeCategory === "All" ? styles.filterActive : ""}`} onClick={() => setActiveCategory("All")}>All</button>
            {categories.map(c => (
              <button key={c.id} className={`${styles.filterBtn} ${activeCategory === c.name ? styles.filterActive : ""}`} onClick={() => setActiveCategory(c.name)}>
                {c.icon} {c.name}
              </button>
            ))}
          </div>
          <select className={styles.sortSelect} value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="default">Sort by</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
        <div className={styles.productGrid}>
          {sorted.map(product => (
            <div key={product.id} className={styles.productCard}>
              <div className={styles.imgWrap}>
                <img src={product.image} alt={product.name} loading="lazy" />
                <div className={styles.badge}>{product.tag}</div>
                <button className={`${styles.wishBtn} ${wishlist.includes(product.id) ? styles.wishlisted : ""}`} onClick={() => toggleWishlist(product.id)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlist.includes(product.id) ? "#EF4444" : "none"} stroke={wishlist.includes(product.id) ? "#EF4444" : "currentColor"} strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>
              <div className={styles.info}>
                <span className={styles.cat}>{product.category}</span>
                <h3>{product.name}</h3>
                <p className={styles.desc}>{product.description}</p>
                <div className={styles.rating}><div className={styles.stars}>{renderStars(product.rating)}</div><span>({product.reviews})</span></div>
                <div className={styles.pricing}>
                  <span className={styles.price}>₹{product.price.toLocaleString("en-IN")}</span>
                  <span className={styles.oldPrice}>₹{product.originalPrice.toLocaleString("en-IN")}</span>
                  <span className={styles.off}>{product.discount}% OFF</span>
                </div>
                <button className={`${styles.cartBtn} ${addedMap[product.id] ? styles.added : ""}`} onClick={() => handleAdd(product)}>
                  {addedMap[product.id] ? "✓ Added" : "Add to Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>
        {sorted.length === 0 && <p className={styles.empty}>No products found in this category.</p>}
      </div>
    </section>
  );
}

export default Shop;
