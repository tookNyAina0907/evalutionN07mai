import { useState, useEffect } from "react";
import { getOrders } from "../../service/OrderService";

function Order() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const ordersData = await getOrders();
        console.log("Orders fetched:", ordersData);
        setOrders(ordersData.data);
      } catch (error) {
        console.error(
          "Erreur lors du chargement des commandes :",
          error.response?.data || error.message
        );
      }
    };

    fetchOrders();
  }, []);

  return (
    <div>
      <h1>Mes commandes</h1>

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        >
          <p>
            <strong>ID :</strong> {order.id}
          </p>

          <p>
            <strong>Numéro de commande :</strong> {order.increment_id}
          </p>

          <p>
            <strong>Date :</strong>{" "}
            {new Date(order.created_at).toLocaleDateString()}
          </p>

          <p>
            <strong>Statut :</strong> {order.status}
          </p>

          <p>
            <strong>Méthode de paiement :</strong> {order.payment_title}
          </p>

          <p>
            <strong>Total :</strong> {order.formatted_grand_total}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Order;