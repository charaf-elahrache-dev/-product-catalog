import ProductCard from './ProductCard';

function ProductList() {
  const products = [
    {
      id: 1,
      name: 'Laptop',
      description: 'Ordinateur portable',
      price: 5000
    },
    {
      id: 2,
      name: 'Phone',
      description: 'Smartphone',
      price: 3000
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Casque audio',
      price: 500
    }
  ];

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          description={product.description}
          price={product.price}
        />
      ))}
    </div>
  );
}

export default ProductList;