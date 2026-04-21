import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

import { useSelector, useDispatch } from "react-redux";
import { addItem, removeItem } from "../store/savedSlice";

function DetailPage() {
  const { barcode } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const saved = useSelector((state) => state.saved.items);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        );
        setProduct(res.data.product);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [barcode]);

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>No product found</p>;

  const isSaved = saved.some((item) => item.code === product.code);

  return (
    <div>
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <h2>{product.product_name}</h2>
      <p>{product.brands}</p>

      <img
        src={product.image_small_url}
        alt={product.product_name}
        width="150"
      />

      <p>Calories: {product.nutriments?.["energy-kcal_100g"]}</p>
      <p>Protein: {product.nutriments?.proteins_100g}</p>
      <p>Carbs: {product.nutriments?.carbohydrates_100g}</p>
      <p>Fat: {product.nutriments?.fat_100g}</p>

      <button
        onClick={() =>
          isSaved
            ? dispatch(removeItem(product.code))
            : dispatch(addItem(product))
        }
      >
        {isSaved ? "Remove from Saved" : "Save"}
      </button>
    </div>
  );
}

export default DetailPage;