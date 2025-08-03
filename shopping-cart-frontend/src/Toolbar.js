import React from 'react';
import axios from 'axios';

export default function Toolbar({ token, setToken }) {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  // CART: Show all cart items for the authenticated user
  const handleCart = async () => {
    try {
      const res = await axios.get('http://localhost:8080/carts', { headers });
      // Cart shape: { ID, UserID, Items: [{ CartID, ItemID, Item }] }
      // Defensive extraction:
      const items = res.data?.Items || res.data?.cart?.Items || [];
      if (!items.length) {
        window.alert('Cart is empty!');
        return;
      }
      const msg = items.map(i =>
        `Cart ID: ${i.CartID || i.cartID}, Item ID: ${i.ItemID || i.itemID}`
      ).join('\n');
      window.alert(msg);
    } catch (err) {
      // If backend replied, show the backend error
      window.alert('Could not load cart.\n' + (err.response?.data?.error || err.message));
    }
  };

  // ORDER HISTORY: Show order IDs (for this user)
  const handleOrderHistory = async () => {
    try {
      const res = await axios.get('http://localhost:8080/orders', { headers });
      const orders = res.data || [];
      if (!orders.length) {
        window.alert('No orders found.');
        return;
      }
      window.alert('Order IDs: ' + orders.map(o => o.ID || o.id).join(', '));
    } catch (err) {
      window.alert('Could not load order history.\n' + (err.response?.data?.error || err.message));
    }
  };

  // CHECKOUT: Place a new order (from current cart)
  const handleCheckout = async () => {
    try {
      await axios.post('http://localhost:8080/orders', {}, { headers });
      window.alert('Order successful!');
    } catch (err) {
      window.alert('Checkout failed.\n' + (err.response?.data?.error || err.message));
    }
  };

  // LOGOUT
  const handleLogout = () => {
    setToken(null);
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <button onClick={handleCheckout}>Checkout</button>{" "}
      <button onClick={handleCart}>Cart</button>{" "}
      <button onClick={handleOrderHistory}>Order History</button>{" "}
      <button style={{ backgroundColor: "#bbb" }} onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
