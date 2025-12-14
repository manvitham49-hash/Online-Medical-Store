const products = [
    { id: 1, name: "Paracetamol", price: 20 },
    { id: 2, name: "Aspirin", price: 30 },
    { id: 3, name: "Vitamin C", price: 25 }
];

const productList = document.getElementById("productList");

products.forEach(product => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
        <h3>${product.name}</h3>
        <p>Price: ₹${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
});

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const product = products.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
}
