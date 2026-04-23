import { useEffect, useRef, useState, useContext, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { cartContext } from "../context/CartContext";
import { products, categories, flashDeals, reviews } from "../../data/productsData";
import styles from "./Home.module.css";

function Home() {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useContext(cartContext);
  const countersRef = useRef([]);
  const revealRef = useRef([]);
  const [addedMap, setAddedMap] = useState({});

  /* ── Flash Sale Countdown ── */
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 42, seconds: 18 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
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

  /* ── Animated Counters ── */
  useEffect(() => {
    const animateCounter = (el) => {
      const target = parseFloat(el.dataset.target);
      const isDecimal = target % 1 !== 0;
      const duration = 2000;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * target;
        if (isDecimal) el.textContent = current.toFixed(1);
        else if (target >= 1000) el.textContent = Math.floor(current).toLocaleString("en-IN") + "+";
        else el.textContent = Math.floor(current) + "+";
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { animateCounter(e.target); obs.unobserve(e.target); }
      });
    }, { threshold: 0.5 });

    countersRef.current.forEach((c) => c && obs.observe(c));
    return () => obs.disconnect();
  }, []);

  /* ── Scroll reveal ── */
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.opacity = "1";
          e.target.style.transform = "translateY(0)";
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

    revealRef.current.forEach((el) => {
      if (el) {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "opacity .6s ease, transform .6s ease";
        obs.observe(el);
      }
    });
    return () => obs.disconnect();
  }, []);

  const handleAddToCart = useCallback((product) => {
    addToCart(product);
    setAddedMap((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAddedMap((prev) => ({ ...prev, [product.id]: false })), 1500);
  }, [addToCart]);

  let revealIdx = 0;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={i <= Math.floor(rating) ? styles.starFilled : styles.starEmpty}>★</span>
      );
    }
    return stars;
  };

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroGradientOrb1}></div>
          <div className={styles.heroGradientOrb2}></div>
          <div className={styles.heroGrid}></div>
        </div>
        <div className={styles.heroContainer}>
          <div className={styles.heroBadge}>
            <span className={styles.pulse}></span> Trusted by 50,000+ Customers
          </div>
          <h1 className={styles.heroTitle}>
            Discover <span className={styles.accent}>Premium Products</span><br />
            for Everyday Life
          </h1>
          <p className={styles.heroDesc}>
            Shop the latest electronics, fashion, accessories and lifestyle essentials with unbeatable prices. Experience shopping reimagined.
          </p>
          <div className={styles.heroButtons}>
            <button className={styles.btnPrimary} onClick={() => navigate("/shop")}>
              Shop Now
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
            <button className={styles.btnSecondary} onClick={() => navigate("/deals")}>View Deals</button>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <div className={styles.statNumber} data-target="10000" ref={el => countersRef.current[0] = el}>0</div>
              <div className={styles.statLabel}>Products</div>
            </div>
            <div className={styles.heroStat}>
              <div className={styles.statNumber} data-target="50000" ref={el => countersRef.current[1] = el}>0</div>
              <div className={styles.statLabel}>Happy Customers</div>
            </div>
            <div className={styles.heroStat}>
              <div className={styles.statNumber} data-target="4.9" ref={el => countersRef.current[2] = el}>0</div>
              <div className={styles.statLabel}>Average Rating</div>
            </div>
          </div>
        </div>
        <div className={styles.heroScroll}>
          <span>Scroll Down</span>
          <div className={styles.scrollArrow}></div>
        </div>
      </section>

      {/* ═══ FEATURED CATEGORIES ═══ */}
      <section className={styles.categoriesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionLabel}><span className={styles.dot}></span> Featured Categories</div>
            <h2 className={styles.sectionTitle}>Shop by <span className={styles.gradientText}>Category</span></h2>
            <p className={styles.sectionSubtitle}>Explore our curated collections across top categories</p>
          </div>
          <div className={styles.categoryGrid}>
            {categories.map((cat, i) => (
              <div key={cat.id} className={styles.categoryCard} ref={el => revealRef.current[revealIdx++] = el} onClick={() => navigate("/shop")}>
                <div className={styles.categoryIcon} style={{ background: `${cat.color}15`, borderColor: `${cat.color}30` }}>
                  <span>{cat.icon}</span>
                </div>
                <h3>{cat.name}</h3>
                <p>{cat.count} Products</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TRENDING PRODUCTS ═══ */}
      <section className={styles.productsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionLabel}><span className={styles.dot}></span> Trending Now</div>
            <h2 className={styles.sectionTitle}>Trending <span className={styles.gradientText}>Products</span></h2>
            <p className={styles.sectionSubtitle}>Our most popular picks loved by thousands of customers</p>
          </div>
          <div className={styles.productGrid}>
            {products.map((product, i) => (
              <div key={product.id} className={styles.productCard} ref={el => revealRef.current[revealIdx++] = el}>
                <div className={styles.productImgWrap}>
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <div className={styles.productBadge}>{product.tag}</div>
                  <button
                    className={`${styles.wishlistBtn} ${wishlist.includes(product.id) ? styles.wishlisted : ""}`}
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill={wishlist.includes(product.id) ? "#EF4444" : "none"} stroke={wishlist.includes(product.id) ? "#EF4444" : "currentColor"} strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                  <div className={styles.productOverlay}>
                    <button className={styles.quickView} onClick={() => navigate("/shop")}>Quick View</button>
                  </div>
                </div>
                <div className={styles.productInfo}>
                  <div className={styles.productCategory}>{product.category}</div>
                  <h3 className={styles.productName}>{product.name}</h3>
                  <div className={styles.productRating}>
                    <div className={styles.stars}>{renderStars(product.rating)}</div>
                    <span className={styles.reviewCount}>({product.reviews})</span>
                  </div>
                  <div className={styles.productPricing}>
                    <span className={styles.currentPrice}>₹{product.price.toLocaleString("en-IN")}</span>
                    <span className={styles.originalPrice}>₹{product.originalPrice.toLocaleString("en-IN")}</span>
                    <span className={styles.discountBadge}>{product.discount}% OFF</span>
                  </div>
                  <button
                    className={`${styles.addToCartBtn} ${addedMap[product.id] ? styles.added : ""}`}
                    onClick={() => handleAddToCart(product)}
                  >
                    {addedMap[product.id] ? (
                      <>✓ Added to Cart</>
                    ) : (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FLASH SALE ═══ */}
      <section className={styles.flashSection}>
        <div className={styles.container}>
          <div className={styles.flashBanner} ref={el => revealRef.current[revealIdx++] = el}>
            <div className={styles.flashLeft}>
              <div className={styles.flashBadge}>⚡ Flash Sale</div>
              <h2>Deals of the Day</h2>
              <p>Don't miss these limited-time offers! Grab them before they're gone.</p>
              <div className={styles.countdown}>
                <div className={styles.countItem}>
                  <span className={styles.countNum}>{pad(timeLeft.hours)}</span>
                  <span className={styles.countLabel}>Hours</span>
                </div>
                <span className={styles.countSep}>:</span>
                <div className={styles.countItem}>
                  <span className={styles.countNum}>{pad(timeLeft.minutes)}</span>
                  <span className={styles.countLabel}>Minutes</span>
                </div>
                <span className={styles.countSep}>:</span>
                <div className={styles.countItem}>
                  <span className={styles.countNum}>{pad(timeLeft.seconds)}</span>
                  <span className={styles.countLabel}>Seconds</span>
                </div>
              </div>
            </div>
            <div className={styles.flashDeals}>
              {flashDeals.map((deal) => (
                <div key={deal.id} className={styles.flashCard}>
                  <img src={deal.image} alt={deal.name} loading="lazy" />
                  <div className={styles.flashInfo}>
                    <h4>{deal.name}</h4>
                    <div className={styles.flashPricing}>
                      <span className={styles.currentPrice}>₹{deal.price.toLocaleString("en-IN")}</span>
                      <span className={styles.originalPrice}>₹{deal.originalPrice.toLocaleString("en-IN")}</span>
                    </div>
                    <span className={styles.flashDiscount}>{deal.discount}% OFF</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ WHY CHOOSE US ═══ */}
      <section className={styles.whySection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionLabel}><span className={styles.dot}></span> Why ShopVerse</div>
            <h2 className={styles.sectionTitle}>Why Customers <span className={styles.gradientText}>Choose Us</span></h2>
            <p className={styles.sectionSubtitle}>We go above and beyond to deliver the best shopping experience</p>
          </div>
          <div className={styles.whyGrid}>
            {[
              { icon: "🚀", title: "Fast Delivery", desc: "Free express shipping on all orders above ₹499. Get your products delivered within 2-3 business days nationwide." },
              { icon: "🔒", title: "Secure Payment", desc: "256-bit SSL encrypted transactions with all major payment methods. Your financial data is always safe with us." },
              { icon: "↩️", title: "Easy Returns", desc: "Hassle-free 30-day return policy. No questions asked — we make returns as simple as ordering." },
              { icon: "💬", title: "24/7 Support", desc: "Round-the-clock customer support via chat, email, and phone. We're always here when you need us." },
            ].map((card, i) => (
              <div key={i} className={styles.whyCard} ref={el => revealRef.current[revealIdx++] = el}>
                <div className={styles.whyIcon}>{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CUSTOMER REVIEWS ═══ */}
      <section className={styles.reviewsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div className={styles.sectionLabel}><span className={styles.dot}></span> Testimonials</div>
            <h2 className={styles.sectionTitle}>What Our Customers <span className={styles.gradientText}>Say</span></h2>
            <p className={styles.sectionSubtitle}>Real stories from real shoppers who love ShopVerse</p>
          </div>
          <div className={styles.reviewGrid}>
            {reviews.map((review, i) => (
              <div key={review.id} className={styles.reviewCard} ref={el => revealRef.current[revealIdx++] = el}>
                <div className={styles.reviewStars}>{renderStars(review.rating)}</div>
                <p className={styles.reviewText}>"{review.text}"</p>
                <div className={styles.reviewAuthor}>
                  <div className={styles.reviewAvatar}>{review.avatar}</div>
                  <div>
                    <div className={styles.reviewName}>{review.name}</div>
                    <div className={styles.reviewDate}>{review.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaBanner} ref={el => revealRef.current[revealIdx++] = el}>
            <h2>Ready to Start <span className={styles.gradientText}>Shopping</span>?</h2>
            <p>Join over 50,000 happy customers and discover premium products at unbeatable prices. Your next favorite product awaits.</p>
            <button className={styles.btnPrimary} onClick={() => navigate("/shop")}>
              Explore All Products
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
