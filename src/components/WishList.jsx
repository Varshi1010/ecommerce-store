function Wishlist({ title, products, removeProduct }) {
  return (
    <div className="wishlist">
      <h2>{title}</h2>

      {products.length === 0 ? (
        <p>No Products</p>
      ) : (
        products.map((product) => (
          <div className="wishlist-item" key={product.id}>
            <span>{product.name}</span>

            {removeProduct && (
              <button
                onClick={() => removeProduct(product.id)}
              >
                Remove
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;