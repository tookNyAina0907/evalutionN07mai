import { useState, useEffect } from "react";
import { createShipment, createInvoice } from "../../service/admin/CheckOutService";
import {
    getAllOrderByPage,
    getMaxPage,
    getItemsByOrderId
} from "../../service/admin/orderService";

function AdminListCommande() {
    const [Allorders, setOrder] = useState([]);
    const [page, setPage] = useState(1);
    const [max, setMax] = useState(0);

    const min = 1;
    const fetchOrders = async () => {
        try {
            const orderData = await getAllOrderByPage(page);
            const orders = orderData.data || orderData.data.data || [];
            setOrder(orders);
        } catch (error) {
            console.error("Erreur orders :", error);
        }
    };
    const fetchMaxPage = async () => {
        try {
            const maxPage = await getMaxPage();
            setMax(maxPage);
        } catch (error) {
            console.error("Erreur max page :", error);
        }
    };
    useEffect(() => {
        fetchMaxPage();
    }, []);

    useEffect(() => {
        fetchOrders();
    }, [page]);
    const handleInvoice = async (orderId) => {
        try {
            const items = await getItemsByOrderId(orderId);
            console.log("aaaa",items);
            await createInvoice(orderId, items);

            console.log("Invoice créée");

            fetchOrders(); // refresh
        } catch (error) {
            console.error("Erreur invoice :", error);
        }
    };
    const handleShipment = async (orderId) => {
        try {
            const items = await getItemsByOrderId(orderId);
            console.log("aaaa",items);
            await createShipment(orderId, items);

            console.log("Shipment créé");

            fetchOrders();
        } catch (error) {
            console.error("Erreur shipment :", error);
        }
    };
    return (
    <>
        <h1>Page Orders</h1>
        <button
            onClick={() => setPage(page - 1)}
            disabled={page === min}
        >
            Précédent
        </button>
        <button
            onClick={() => setPage(page + 1)}
            disabled={page === max}
        >
            Suivant
        </button>
        <table
            border="1"
            cellPadding="10"
            style={{ width: "100%", borderCollapse: "collapse" }}
        >
            <thead>
                <tr>
                    <th>Actions</th>
                    <th>ID</th>
                    <th>Numéro de commande</th>
                    <th>Statut</th>
                    <th>Total</th>
                </tr>
            </thead>

            <tbody>
                {Allorders.map((order) => (
                    <tr key={order.id}>
                        <td>
                            {!order.invoices || order.invoices.length === 0 ? (
                                <button onClick={() => handleInvoice(order.id)}>
                                    Facturer
                                </button>
                            ) : (
                                <span>Facturée</span>
                            )}
                            {!order.shipments || order.shipments.length === 0 ? (
                                <button
                                    onClick={() => handleShipment(order.id)}
                                    style={{ marginLeft: "10px" }}
                                >
                                    payer
                                </button>
                            ) : (
                                <span style={{ marginLeft: "10px" }}>
                                    payer
                                </span>
                            )}
                        </td>

                        <td>{order.id}</td>
                        <td>{order.increment_id}</td>
                        <td>{order.status}</td>
                        <td>{order.formatted_grand_total}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </>
    );
}

export default AdminListCommande;