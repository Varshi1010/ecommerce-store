export const mergeWishlists = (wishlistA, wishlistB) => {
  const uniqueProducts = new Map();

  [...wishlistA, ...wishlistB].forEach((product) => {
    uniqueProducts.set(product.id, product);
  });

  return [...uniqueProducts.values()];
};