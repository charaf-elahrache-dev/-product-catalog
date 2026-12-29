import './App.css';

import Header from './composants/header';
import ProductList from './composants/ProductList';
import Footer from './composants/footer';

function App() {
  return (
    <div className="App">
      <Header />

      <main>
        <h2>Our Products</h2>
        <ProductList />
      </main>

      <Footer />
    </div>
  );
}

export default App;