import { Fragment } from "react/jsx-runtime";
import "./App.css";
import { ProductCard } from "./components/ProductCard";
import { ProductList } from "./components/ProductList";
import { ProductFilter } from "./components/ProductFilter";
import { useState } from "react";

function App() {
  const products = [
    {
      id: 1,
      imgSrc: "images/iphone15pro.png",
      title: "iPhone 15Pro",
      specification: [
        "A17 Pro chip with 6-core GPU",
        "3x or 5x Telephoto camera",
        "Up to 29 hours video playback",
      ],
      stockCount: 10,
      price: 999,
    },
    {
      id: 2,
      imgSrc: "images/airpods.png",
      title: "AirPods Pro",
      specification: [
        "Noise Cancellation",
        "Dust, sweat, and water resistant",
        "Up to 6 hours of listening",
      ],
      stockCount: 0,
      price: 249,
    },
    {
      id: 3,
      imgSrc: "images/apple-watch.png",
      title: "Apple Watch 9",
      specification: [
        "45mm or 41mm case size",
        "Always-On Retina display",
        "Up to 18 hours normal use",
      ],
      stockCount: 5,
      price: 499,
    },
  ];

  const [filters, setFilters] = useState({
    price: {
      min: 0,
      max: 999,
    },
    other: "Other value",
  });

  const [favorites, setFavorites] = useState([]);

  function handleFilter(key, value) {
    setFilters((prevFilters) => ({
      ...prevFilters,
      price: {
        ...prevFilters.price,
        [key]: value,
      },
    }));
  }

  function handlePurchase(product) {
    alert(`You cicked on ${product.title} which cost $${product.price}`);
  }

  function handleFavorites(productId) {
    if (favorites.includes(productId)) {
      setFavorites((prevFavorites) =>
        prevFavorites.filter((id) => id !== productId)
      );
    } else {
      setFavorites((prevFavorites) => [...prevFavorites, productId]);
    }
  }

  return (
    <div className="App">
      <ProductList>
        {products?.map(
          (
            product //optional chaining operator ( ?. ) to safely access the products array in case it is undefined or null
          ) => (
            <ProductCard
              key={product.title}
              product={product}
              isFavorite={favorites.includes(product.id)}
              onPurchase={handlePurchase}
              onFavorite={handleFavorites}
            />
          )
        )}
      </ProductList>

      <h2>Product which cost up to $500</h2>
      <ProductFilter filters={filters} onFilter={handleFilter} />

      {products
        ?.filter(
          ({ price }) =>
            price >= filters.price.min && price <= filters.price.max
        )
        .map(({ title, price }) => (
          <Fragment key={title}>
            <hr className="LineDivider" />
            <p className="ListTitle">
              {title} - ${price}
            </p>
          </Fragment>
        ))}
    </div>
  );
}

export default App;
