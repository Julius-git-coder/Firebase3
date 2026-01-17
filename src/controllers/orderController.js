exports.getOrders = (req, res) => {
    res.status(200).json({
        message: "OrderController: Successfully fetched all orders.",
        orders: [
            { id: 101, item: "Laptop", amount: 1200 },
            { id: 102, item: "Smartphone", amount: 800 }
        ]
    });
};

exports.createOrder = (req, res) => {
    const { item, amount } = req.body;
    res.status(201).json({
        message: "OrderController: Successfully placed a new order.",
        order: { id: Date.now(), item, amount }
    });
};
