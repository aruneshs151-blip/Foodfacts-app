function FoodCard({ product }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h2>{product.product_name || "No Name"}</h2>
      <p>{product.brands || "No Brand"}</p>

      <img
        src={
          product.image_small_url ||
          "https://via.placeholder.com/150"
        }
        alt={product.product_name}
        width="150"
      />

      <p>Calories: {product.nutriments?.["energy-kcal_100g"] || "N/A"}</p>
      <p>Protein: {product.nutriments?.proteins_100g || "N/A"}</p>
      <p>Carbs: {product.nutriments?.carbohydrates_100g || "N/A"}</p>
      <p>Fat: {product.nutriments?.fat_100g || "N/A"}</p>
    </div>
  );
}

export default FoodCard;