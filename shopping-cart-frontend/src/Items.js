import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Items({ token }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8080/items')
      .then(res => setItems(res.data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const addToCart = async (itemId) => {
    try {
      await axios.post(
        'http://localhost:8080/carts',
        { itemId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      window.alert('Item added to cart!');
    } catch {
      window.alert('Not added.');
    }
  };

  if (loading) return <div>Loading items...</div>;
  if (!items.length) return <div>No items available.</div>;

  return (
    <>
      <h2>Items</h2>
      <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
        {items.map(item => (
          <li key={item.ID || item.id} style={{ marginBottom: 10, cursor: 'pointer' }}>
            <span onClick={() => addToCart(item.ID || item.id)} style={{ userSelect: 'none' }}>
              <strong>{item.Name || item.name}</strong> — ${item.Price || item.price}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
