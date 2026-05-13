import { getCartItems, updateCartItem } from "../../service/cartService";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { removeFromCart } from "../../service/cartService";
function Cart() {
    let [cartItems, setCartItems] = useState([]);
    // const [loading, setLoading] = useState(true);
    let items = null;
    useEffect(() => {
        const fetchCartItems = async () => {
            try {
                items = await getCartItems();
                const cartData = items.data.items;

                setCartItems(cartData);
            } catch (error) {
                console.error(
                    "Erreur lors de la récupération des articles du panier :",
                    error
                );
            }
        };

        fetchCartItems();
    }, []);

    const handleRemoveFromCart = (itemId) => {
        removeFromCart(itemId)
            .then((data) => {
                setCartItems(data.data.items);
            })
            .catch((error) => {
                console.error("Erreur lors de la suppression de l'article du panier :", error);
            });
    };

    const handleUpdateCartItem = async (itemId, quantity) => {
        try {
            await updateCartItem({
                    [itemId]: quantity,
            });

            const updatedItems = await getCartItems();
            setCartItems(updatedItems.data.items);
            console.log("Article du panier mis à jour avec succès");
        } catch (error) {
            console.error("Erreur lors de la mise à jour de l'article du panier :", error);
        }

    };

    return (
        <div>
            <h1>Cart</h1>
            {cartItems.length === 0 ? (
                <p>Votre panier est vide.</p>
            ) : (
                <ul>
                    {cartItems.map((item) => (
                        <li key={item.id}>
                            <p>{item.name}</p>
                            <form onSubmit={(e) => {
                                e.preventDefault();
                                const quantity = e.target.quantity.value;

                                handleUpdateCartItem(item.id, quantity);
                            }}>
                                <input type="number" defaultValue={item.quantity} name="quantity" />
                                <button type="submit">Mettre à jour</button>
                            </form>
                            <p>Prix: {item.price}</p>
                            <button onClick={() => handleRemoveFromCart(item.id)}>Supprimer</button>
                        </li>
                    ))}
                </ul>
            )}
            <Link to="/checkout">valider le panier</Link>
        </div>
    );
}
export default Cart;