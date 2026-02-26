function fetchProducts() {
    return fetch("https://fakestoreapi.com/products")
        .then((response) => {
        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }
        return response.json();
    })
        .then((data) => {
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
export {};
