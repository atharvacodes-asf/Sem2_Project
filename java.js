import "./style.css";

function App() {
  return (
    <div>

      {/* Navbar */}
      <nav className="navbar">

        <h1 className="logo">
          Nykaa Clone
        </h1>

        <ul className="nav-links">
          <li>Home</li>
          <li>Products</li>
          <li>Offers</li>
          <li>Contact</li>
        </ul>

      </nav>



      {/* Hero Section */}
      <section className="hero">

        <div className="hero-text">

          <h2>
            Beauty Products
            <span> For Everyone</span>
          </h2>

          <p>
            Discover premium beauty and skincare products at amazing prices.
          </p>

          <button>
            Shop Now
          </button>

        </div>


        <img
          src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop"
          alt="Beauty"
        />

      </section>



      {/* Products Section */}
      <section className="products">

        <h2>
          Trending Products
        </h2>


        <div className="product-grid">


          <div className="card">

            <img
              src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop"
              alt=""
            />

            <div className="card-content">

              <h3>Lipstick</h3>

              <p>₹499</p>

              <button>
                Add To Cart
              </button>

            </div>

          </div>



          <div className="card">

            <img
              src="https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop"
              alt=""
            />

            <div className="card-content">

              <h3>Perfume</h3>

              <p>₹1299</p>

              <button>
                Add To Cart
              </button>

            </div>

          </div>



          <div className="card">

            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop"
              alt=""
            />

            <div className="card-content">

              <h3>Skin Care</h3>

              <p>₹899</p>

              <button>
                Add To Cart
              </button>

            </div>

          </div>

        </div>

      </section>



      {/* Footer */}
      <footer>

        <p>
          © 2026 Nykaa Clone. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;