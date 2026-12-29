function ProductCard(props) {
  return (
    <div className="product-card">
      <h3>{props.name}</h3>
      <p>{props.description}</p>
      <p>Price: {props.price} DH</p>
    </div>
  );
}

export default ProductCard;