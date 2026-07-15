function ProductCard({ product, addToA, addToB }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <p>₹{product.price}</p>

      <p>{product.category}</p>

      <button onClick={() => addToA(product)}>
        Add to Wishlist A
      </button>

      <button onClick={() => addToB(product)}>
        Add to Wishlist B
      </button>
    </div>
  );
}

export default ProductCard;