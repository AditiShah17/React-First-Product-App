export function ProductFilter({ filters }) {
  return (
    <div>
      Price: $
      <input
        defaultValue={filters.minPrice}
        type="number"
        min={0}
        max={999}
        onChange={(event) => console.log(event.target.value)}
      />{" "}
      - $
      <input
        defaultValue={filters.maxPrice}
        type="number"
        min={0}
        max={999}
        onChange={(event) => console.log(event.target.value)}
      />
    </div>
  );
}
