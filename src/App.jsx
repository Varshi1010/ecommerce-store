import { useEffect, useState } from "react";
import "./App.css";

import products from "./data/products";
import ProductCard from "./components/ProductCard";
import Wishlist from "./components/Wishlist";
import { mergeWishlists } from "./utils/mergeWishlist";

function App() {
  const [wishlistA, setWishlistA] = useState([]);
  const [wishlistB, setWishlistB] = useState([]);
  const [mergedWishlist, setMergedWishlist] = useState([]);

  useEffect(() => {
    const savedA =
      JSON.parse(localStorage.getItem("wishlistA")) || [];

    const savedB =
      JSON.parse(localStorage.getItem("wishlistB")) || [];

    setWishlistA(savedA);
    setWishlistB(savedB);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "wishlistA",
      JSON.stringify(wishlistA)
    );
  }, [wishlistA]);

  useEffect(() => {
    localStorage.setItem(
      "wishlistB",
      JSON.stringify(wishlistB)
    );
  }, [wishlistB]);

  const addToWishlistA = (product) => {
    if (!wishlistA.find((item) => item.id === product.id)) {
      setWishlistA([...wishlistA, product]);
    }
  };

  const addToWishlistB = (product) => {
    if (!wishlistB.find((item) => item.id === product.id)) {
      setWishlistB([...wishlistB, product]);
    }
  };

  const removeA = (id) => {
    setWishlistA(
      wishlistA.filter((item) => item.id !== id)
    );
  };

  const removeB = (id) => {
    setWishlistB(
      wishlistB.filter((item) => item.id !== id)
    );
  };

  const handleMerge = () => {
    setMergedWishlist(
      mergeWishlists(wishlistA, wishlistB)
    );
  };

  return (
    <div className="container">
      <h1>E-Commerce Store</h1>

      <div className="products">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToA={addToWishlistA}
            addToB={addToWishlistB}
          />
        ))}
      </div>

      <Wishlist
        title="Wishlist A"
        products={wishlistA}
        removeProduct={removeA}
      />

      <Wishlist
        title="Wishlist B"
        products={wishlistB}
        removeProduct={removeB}
      />

      <button className="merge-btn" onClick={handleMerge}>
        Merge Wishlists
      </button>

      <Wishlist
        title="Merged Wishlist"
        products={mergedWishlist}
      />
    </div>
  );
}

export default App;