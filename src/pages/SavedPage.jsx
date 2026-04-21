import { useSelector, useDispatch } from "react-redux";
import { removeItem } from "../store/savedSlice";
import { useNavigate } from "react-router-dom";

function SavedPage() {
  const saved = useSelector((state) => state.saved.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (saved.length === 0) {
    return <p>No saved items</p>;
  }

  return (
    <div>
      <h2>Saved Items</h2>

      {saved.map((item) => (
        <div key={item.code} style={{ marginBottom: "15px" }}>
          <h3>{item.product_name}</h3>
          <p>{item.brands}</p>

          <button onClick={() => navigate(`/product/${item.code}`)}>
            View Details
          </button>

          <button onClick={() => dispatch(removeItem(item.code))}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default SavedPage;