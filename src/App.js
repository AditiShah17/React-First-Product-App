import { Fragment } from "react/jsx-runtime";
import "./App.css";
import { ProductCard } from "./components/ProductCard";
import { ProductList } from "./components/ProductList";
import { ProductFilter } from "./components/ProductFilter";
import { useState } from "react";
import { products as productData } from "./data/products";

function App() {
  const [products, setProducts] = useState(productData);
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

  function handlePurchase(productId, stockCount) {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === productId ? { ...product, stockCount } : product
      )
    );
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
