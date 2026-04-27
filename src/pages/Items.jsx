import react from "react";

//Display a list of items.
const items = [
  {
    id: 1,
    name: "Item 1",
    price: 10,
  },
  {
    id: 2,
    name: "Item 2",
    price: 20,
  }
];

function Items() {
  return (
    <div>
      <h1>Items</h1>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <h2>Name: {item.name}</h2>
            <p>Price: ${item.price.toFixed(2)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Items;