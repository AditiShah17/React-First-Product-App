import { useState } from "react";
import "./ProductCard.css";

export function ProductCard({
  product,
  background = "slategray",
  onPurchase,
  onFavorite,
  isFavorite,
}) {
  //...restProps - use Rest parameter feature which pack all node destructed variable into object or array
  const [stockCount, setStockCount] = useState(product.stockCount);
  const [showMore, setShowMore] = useState(false);

  function handleClick() {
    setStockCount((prevStockCount) => prevStockCount - 1);
    onPurchase(product);
  }

  function handleTwoClick() {
    setStockCount((prevStockCount) => prevStockCount - 2);
  }
  // {isFavorite ? "❤️" :
  return (
    <article className="Container" style={{ background }}>
      <button className="Favorite" onClick={() => onFavorite(product.id)}>
        {isFavorite ? "❤️" : "🤍"}
      </button>
      <h2>{product.title}</h2>
      <img src={product.imgSrc} alt={product.title} width={128} height={128} />

      <p>Specification</p>
      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? "Hide" : "Show"}
      </button>

      {showMore && (
        <ul className="Specification">
          {product.specification?.map((spec, index) => (
            <li key={index}>{spec}</li>
          ))}
        </ul>
      )}
      <Status stockCount={stockCount} />
      {stockCount > 0 && ( //if and then condition
        <>
          <p>Price: ${product.price}</p>
          <button onClick={handleClick}>Buy Now</button>
        </>
      )}
      {stockCount > 2 && <button onClick={handleTwoClick}>Buy 2</button>}
    </article>
  );
}
function Status({ stockCount }) {
  const notAvailableStock = <p className="NotAvailableStatus">No Available</p>;
  const AvailableStock = (
    <p className="AvailableStatus">{stockCount} items available</p>
  );

  return stockCount === 0 ? notAvailableStock : AvailableStock;
}
