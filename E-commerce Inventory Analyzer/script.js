const products = [
  { id: "P001", name: "Boxing Gloves", category: "Equipment", price: 200, stock: 10 },
  { id: "P002", name: "Hand Wraps", category: "Protection", price: 40, stock: 20 },
  { id: "P003", name: "Mouth Guard", category: "Protection", price: 60, stock: 3 },
  { id: "P004", name: "Head Guard", category: "Protection", price: 180, stock: 2 },
  { id: "P005", name: "Boxing Shoes", category: "Equipment", price: 350, stock: 6 },
  { id: "P006", name: "Punching Bag", category: "Training", price: 500, stock: 4 },
  { id: "P007", name: "Skipping Rope", category: "Training", price: 30, stock: 15 },
  { id: "P008", name: "Groin Guard", category: "Protection", price: 120, stock: 0 },
  { id: "P009", name: "Focus Mitts", category: "Training", price: 250, stock: 8 },
  { id: "P010", name: "Boxing Shorts", category: "Clothing", price: 90, stock: 12 }
];
let totalValue = 0;

for (let i = 0; i < products.length; i++) {
  totalValue = totalValue + products[i].price * products[i].stock;
}

console.log("Total inventory value: $" + totalValue);

const categorySummary = {};

for (let i = 0; i < products.length; i++) {
  let cat = products[i].category;

  if (!categorySummary[cat]) {
    categorySummary[cat] = 0;
  }

  categorySummary[cat] = categorySummary[cat] + products[i].price * products[i].stock;
}

for (let cat in categorySummary) {
  console.log(cat + ": $" + categorySummary[cat]);
}
const LOW_STOCK = 5;

for (let i = 0; i < products.length; i++) {
  products[i].lowStock = products[i].stock < LOW_STOCK;
}

console.log("Low stock products:");

for (let i = 0; i < products.length; i++) {
  if (products[i].lowStock === true) {
    console.log(products[i].name);
  }
}
for (let i = 0; i < products.length; i++) {
  if (products[i].category === "Equipment") {
    products[i].price = products[i].price * 0.9;
  }
}

console.log("Updated Equipment prices:");

for (let i = 0; i < products.length; i++) {
  if (products[i].category === "Equipment") {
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

console.log("Products length after cleanup: " + products.length);
const clone = { ...products[0], warranty: "1 year" };

console.log("Original product:");
console.log(products[0]);

console.log("Clone product:");
console.log(clone); 
