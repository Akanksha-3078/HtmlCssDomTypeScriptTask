type Product = {
  id: number;
  title: string;
  price: number;
};
function fetchProducts(): Promise<Product[]> {
  return fetch("https://fakestoreapi.com/products")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      return response.json();
    })
    .then((data: Product[]) => {
      console.log("Products fetched successfully");
      return data;
    });
}
fetchProducts()
  .then((products) => {
    products.forEach((product) => {
      console.log(`${product.title} - ₹${product.price}`);
    });
  })
  .catch((error) => {
    console.error("Error:", error.message);
  })
  .finally(() => {
    console.log("Request completed (Success or Failure)");
  });
  