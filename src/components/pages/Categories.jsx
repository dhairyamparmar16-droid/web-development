import { useNavigate } from "react-router-dom";
import { categories } from "../../data/productsData";
import styles from "./Categories.module.css";

function Categories() {
  const navigate = useNavigate();
  return (
    <section className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Shop by <span className={styles.gradientText}>Category</span></h1>
          <p>Explore our curated collections across all top categories</p>
        </div>
        <div className={styles.grid}>
          {categories.map(cat => (
            <div key={cat.id} className={styles.card} onClick={() => navigate("/shop")}>
              <div className={styles.iconWrap} style={{ background: `${cat.color}12`, borderColor: `${cat.color}30` }}>
                <span className={styles.icon}>{cat.icon}</span>
              </div>
              <h3>{cat.name}</h3>
              <p>{cat.count} Products</p>
              <span className={styles.explore}>Explore →</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Categories;
