Absolutely! Here's a complete example of a simple ReactJS e-commerce site using **dummy data** and dynamic routing with `react-router-dom`. This version doesn't rely on an external API — it uses local data to simulate product fetching.

---

## 🛍️ Simple ReactJS E-Commerce Site with Dummy Data

### 📁 Project Structure
```
src/
├── App.js
├── data/products.js
└── components/
    ├── Home.js
    └── ProductDetail.js
```

---

### 1️⃣ `products.js` – Dummy Product Data
```jsx
// src/data/products.js
const products = [
  { id: '1', name: 'Eco Water Bottle', price: 15.99, description: 'Reusable and BPA-free.' },
  { id: '2', name: 'Wireless Headphones', price: 89.99, description: 'Noise-cancelling with long battery life.' },
  { id: '3', name: 'Yoga Mat', price: 25.5, description: 'Non-slip surface, perfect for workouts.' },
];

export default products;
```

---

### 2️⃣ `App.js` – Routing Setup
```jsx
// src/App.js
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import ProductDetail from './components/ProductDetail';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetail />} />
      </Routes>
    </Router>
  );
}

export default App;
```

---

### 3️⃣ `Home.js` – Product Listing Page
```jsx
// src/components/Home.js
import { Link } from 'react-router-dom';
import products from '../data/products';

function Home() {
  return (
    <div>
      <h1>Our Products</h1>
      <div className="product-list">
        {products.map((product) => (
          <Link to={`/products/${product.id}`} key={product.id}>
            <div className="product-card">
              <h3>{product.name}</h3>
              <p>${product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
```

---

### 4️⃣ `ProductDetail.js` – Dynamic Product Page
```jsx
// src/components/ProductDetail.js
import { useParams } from 'react-router-dom';
import products from '../data/products';

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return <div>Product not found.</div>;
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Description:</strong> {product.description}</p>
    </div>
  );
}

export default ProductDetail;
```

---

### 🧠 Key Concepts Recap
- **Dynamic Routing**: `/products/:id` allows each product to have its own page.
- **useParams**: Extracts the `id` from the URL.
- **Dummy Data**: Simulates a product database without needing an API.

