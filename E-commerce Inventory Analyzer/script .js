const products = [
  { id: "P001", name: "Boxing Gloves", category: "Sports", price: 120, stock: 4 },
  { id: "P002", name: "Hand Wraps", category: "Sports", price: 25, stock: 15 },
  { id: "P003", name: "Headphones", category: "Electronics", price: 80, stock: 8 },
  { id: "P004", name: "Smart Watch", category: "Electronics", price: 200, stock: 3 },
  { id: "P005", name: "Book", category: "Books", price: 40, stock: 10 },
  { id: "P006", name: "T-Shirt", category: "Clothing", price: 60, stock: 0 },
  { id: "P007", name: "Laptop", category: "Electronics", price: 1500, stock: 2 },
  { id: "P008", name: "Shoes", category: "Clothing", price: 250, stock: 6 },
  { id: "P009", name: "Old Charger", category: "Electronics", price: 0, stock: 5 }
];

let totalValue = 0;

for (let i = 0; i < products.length; i++) {
  totalValue += products[i].price * products[i].stock;
}

console.log("Total inventory value: $" + totalValue);

const categorySummary = {};

for (let i = 0; i < products.length; i++) {
  let cat = products[i].category;

  if (!categorySummary[cat]) {
    categorySummary[cat] = 0;
  }

  categorySummary[cat] += products[i].price * products[i].stock;
}

for (let cat in categorySummary) {
  console.log(cat + ": $" + categorySummary[cat]);
}

const LOW_STOCK = 5;

for (let i = 0; i < products.length; i++) {
  products[i].lowStock = products[i].stock < LOW_STOCK;
}

console.log("Low stock items:");

for (let i = 0; i < products.length; i++) {
  if (products[i].lowStock === true) {
    console.log(products[i].name);
  }
}

for (let i = 0; i < products.length; i++) {
  if (products[i].category === "Electronics") {
    products[i].price = products[i].price * 0.9;
  }
}

console.log("Updated Electronics prices:");

for (let i = 0; i < products.length; i++) {
  if (products[i].category === "Electronics") {
    console.log(products[i].name + ": $" + products[i].price);
  }
}

const available = [];

for (let i = 0; i < products.length; i++) {
  if (products[i].stock > 0) {
    available.push(products[i]);
  }
}

console.log("Available items count: " + available.length);

for (let i = 0; i < available.length; i++) {
  console.log(available[i].name);
}

for (let i = products.length - 1; i >= 0; i--) {
  if (products[i].price <= 0 || products[i].stock === 0) {
    products.splice(i, 1);
  }
}

console.log("New products length: " + products.length);

const clone = { ...products[0], warranty: "1 year" };

console.log("Original product:");
console.log(products[0]);

console.log("Cloned product:");
console.log(clone);
