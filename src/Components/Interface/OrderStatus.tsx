import {useState} from "react";

interface Order {
    id: string;
    productName: string;
    isDelivered: boolean;
}

const OrderStatus = () => {
    const [orders] = useState<Order[]>([
        {id: "A14", productName: "Package", isDelivered: false},
        {id: "B28", productName: "Meal", isDelivered: false},
        {id: "C57", productName: "Item", isDelivered: true},
    ]);
    return (
        <>
            <div>
                {orders.map((order) => (
                    <p>The order {order.id} - {order.productName}: {order.isDelivered ? "Order has been delivered" : "Order hasn't been delivered"}</p>
                ))}
            </div>
        </>
    )
}

export default OrderStatus;