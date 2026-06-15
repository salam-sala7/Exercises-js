const products = [
  { name: "Laptop", category: "Electronics", price: 999.99, stock: 10 },
  { name: "Phone", category: "Electronics", price: 699.99, stock: 25 },
  { name: "Headphones", category: "Electronics", price: 149.99, stock: 50 },
  { name: "JS Basics", category: "Books", price: 29.99, stock: 100 },
  { name: "Clean Code", category: "Books", price: 34.99, stock: 80 },
  { name: "Hoodie", category: "Clothing", price: 59.99, stock: 30 },
  { name: "Dev T-Shirt", category: "Clothing", price: 24.99, stock: 60 },
  { name: "USB Hub", category: "Accessories", price: 39.99, stock: 40 },
  { name: "Mouse Pad", category: "Accessories", price: 19.99, stock: 75 },
  { name: "Monitor", category: "Electronics", price: 399.99, stock: 15 },
];

function computeTotalValue(products) {
  let totalValue = 0;

  for (let i = 0; i < products.length; i++) {
    totalValue += products[i].price * products[i].stock;
  }

  return totalValue;
}

function computeCategorySummary(products) {
  let categorySummary = {};

  for (let i = 0; i < products.length; i++) {
    let category = products[i].category;
    let value = products[i].price * products[i].stock;

    if (!categorySummary[category]) {
      categorySummary[category] = 0;
    }

    categorySummary[category] += value;
  }

  return categorySummary;
}

console.log(computeTotalValue(products));
console.log(computeCategorySummary(products));