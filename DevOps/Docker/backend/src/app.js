import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello, World!");
});      

app.get("/api", (req, res) => {
    res.status(200).json({ message: "API is working!" });
});

app.get("/api/users", (req, res) => {
    const users = [
        { id: 1, name: "John Doe" },
        { id: 2, name: "Jane Smith" },
    ];
    res.send(users);
});

app.get("/api/products", (req, res) => {
    const products = [
        { id: 1, name: "Product A", price: 10.99 },
        { id: 2, name: "Product B", price: 19.99 },
    ];
    res.send(products);
});

app.get("/api/orders", (req, res) => {
    const orders = [
        { id: 1, userId: 1, productId: 2, quantity: 3 },
        { id: 2, userId: 2, productId: 1, quantity: 1 },
    ];
    res.send(orders);
});

export default app;


