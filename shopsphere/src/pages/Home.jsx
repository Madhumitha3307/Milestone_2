import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['all']);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load products');
        return res.json();
      })
      .then(data => setProducts(data))
      .catch(() => setError('Unable to load products. Please try again.'))
      .finally(() => setLoading(false));

    fetch('https://fakestoreapi.com/products/categories')
      .then(res => res.json())
      .then(data => setCategories(['all', ...data]))
      .catch(() => console.log('Unable to load categories'));
  }, []);

  const shownProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchesCategory =
        category === 'all' || product.category === category;

      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sort === 'low') {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === 'high') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, category, search, sort]);

  return (
    <main>
      <section className="store-layout">

        <aside className="sidebar">
          <h3>Categories</h3>

          {categories.map(item => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`category-button ${
                category === item ? 'selected' : ''
              }`}
            >
              {item === 'all'
                ? '◈ All Products'
                : `♧ ${item.charAt(0).toUpperCase() + item.slice(1)}`}
            </button>
          ))}

          <div className="sort-block">
            <h3>Sort By</h3>

            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          <div className="side-note">
            <span>✦</span>
            <strong>A little treat for you</strong>
            <p>Discover everyday favourites at prices you'll love.</p>
          </div>
        </aside>

        <div className="main-content">

          <section className="hero">
            <div className="hero-copy">
              <span className="eyebrow">THE SEASON'S BEST PICKS</span>

              <h1>Big Savings.<br />Bigger Smiles!</h1>

              <p>Find your favourites and make every day special.</p>

              <a href="#products" className="primary-button">
                Shop Now →
              </a>
            </div>

            <div className="hero-art">
              <div className="hero-orbit orbit-one"></div>
              <div className="hero-orbit orbit-two"></div>
              <span className="hero-bag">🛍️</span>
              <span className="sparkle">✦</span>
            </div>

            <span className="discount-tag">UP TO 70% OFF</span>
          </section>

          <section className="products-section" id="products">

            <div className="section-heading">
              <div>
                <span className="eyebrow">CURATED FOR YOU</span>
                <h2>Trending Products ✦</h2>
              </div>

              <span className="result-count">
                {shownProducts.length} items
              </span>
            </div>

            <div className="search-row">
              <label className="search-box">
                <span>⌕</span>

                <input
                  type="text"
                  placeholder="Search products..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </label>
            </div>

            {loading ? (
              <Loader />
            ) : error ? (
              <div className="message-state">
                <h3>Something went wrong</h3>
                <p>{error}</p>
                <button
                  className="primary-button"
                  onClick={() => location.reload()}
                >
                  Try Again
                </button>
              </div>
            ) : shownProducts.length > 0 ? (
              <div className="product-grid">
                {shownProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            ) : (
              <div className="message-state">
                <h3>No products found</h3>
                <p>Try another search or category.</p>

                <button
                  className="outline-button"
                  onClick={() => {
                    setSearch('');
                    setCategory('all');
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}

          </section>
        </div>
      </section>

      <footer id="contact">
        <span className="brand">▣ ShopSphere</span>
        <p id="about">A little joy in every order.</p>
        <small>© 2026 ShopSphere. Demo storefront for learning.</small>
      </footer>
    </main>
  );
}

export default Home;