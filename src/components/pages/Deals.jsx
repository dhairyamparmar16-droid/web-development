import { useState, useEffect, useContext, useCallback } from "react";
import { cartContext } from "../context/CartContext";
import { flashDeals, products } from "../../data/productsData";
import styles from "./Deals.module.css";

function Deals() {
  const { addToCart } = useContext(cartContext);
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 42, seconds: 18 });
  const [addedMap, setAddedMap] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAdd = useCallback((p) => {
    addToCart(p);
    setAddedMap(prev => ({ ...prev, [p.id]: true }));
    setTimeout(() => setAddedMap(prev => ({ ...prev, [p.id]: false })), 1500);
  }, [addToCart]);

  const pad = n => String(n).padStart(2, "0");
  const topDeals = products.filter(p => p.discount >= 40);

  return (
    <section className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.badge}>⚡ Limited Time</div>
          <h1>Flash <span className={styles.gradientText}>Deals</span></h1>
          <p>Grab these incredible offers before they're gone!</p>
          <div className={styles.countdown}>
            <div className={styles.countItem}><span className={styles.num}>{pad(timeLeft.hours)}</span><span className={styles.label}>Hours</span></div>
            <span className={styles.sep}>:</span>
            <div className={styles.countItem}><span className={styles.num}>{pad(timeLeft.minutes)}</span><span className={styles.label}>Min</span></div>
            <span className={styles.sep}>:</span>
            <div className={styles.countItem}><span className={styles.num}>{pad(timeLeft.seconds)}</span><span className={styles.label}>Sec</span></div>
          </div>
        </div>

        <h2 className={styles.subHead}>⚡ Flash Deals</h2>
        <div className={styles.flashGrid}>
          {flashDeals.map(deal => (
            <div key={deal.id} className={styles.card}>
              <div className={styles.imgWrap}>
                <img src={deal.image} alt={deal.name} loading="lazy" />
                <div className={styles.discBadge}>{deal.discount}% OFF</div>
              </div>
              <div className={styles.info}>
                <h3>{deal.name}</h3>
                <div className={styles.pricing}>
                  <span className={styles.price}>₹{deal.price.toLocaleString("en-IN")}</span>
                  <span className={styles.old}>₹{deal.originalPrice.toLocaleString("en-IN")}</span>
                </div>
                <button className={`${styles.cartBtn} ${addedMap[deal.id] ? styles.added : ""}`} onClick={() => handleAdd(deal)}>
                  {addedMap[deal.id] ? "✓ Added" : "Add to Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {topDeals.length > 0 && (
          <>
            <h2 className={styles.subHead}>🔥 Biggest Discounts</h2>
            <div className={styles.flashGrid}>
              {topDeals.map(deal => (
                <div key={deal.id} className={styles.card}>
                  <div className={styles.imgWrap}>
                    <img src={deal.image} alt={deal.name} loading="lazy" />
                    <div className={styles.discBadge}>{deal.discount}% OFF</div>
                  </div>
                  <div className={styles.info}>
                    <h3>{deal.name}</h3>
                    <div className={styles.pricing}>
                      <span className={styles.price}>₹{deal.price.toLocaleString("en-IN")}</span>
                      <span className={styles.old}>₹{deal.originalPrice.toLocaleString("en-IN")}</span>
                    </div>
                    <button className={`${styles.cartBtn} ${addedMap[deal.id] ? styles.added : ""}`} onClick={() => handleAdd(deal)}>
                      {addedMap[deal.id] ? "✓ Added" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Deals;
