import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [gst, setGst] = useState(0);  // GST state added
  const [total, setTotal] = useState(0);

  useEffect(() => {
    // Fetch cart items from API
    const fetchCart = async () => {
      try {
        const response = await axios.get('/api/cart');
        setCartItems(response.data.items);
        calculateTotals(response.data.items);
      } catch (error) {
        console.error('Error fetching cart:', error);
      }
    };
    fetchCart();
  }, []);

  const calculateTotals = (items) => {
    const sub = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const gstAmount = sub * 0.18;  // 18% GST calculation
    setSubtotal(sub);
    setGst(gstAmount);
    setTotal(sub + gstAmount);  // Total includes GST
  };

  const handlePurchase = async () => {
    try {
      await axios.post('/api/purchases', { items: cartItems, subtotal, gst, total });  // Included GST in payload
      alert('Purchase successful!');
      setCartItems([]);
      setSubtotal(0);
      setGst(0);
      setTotal(0);
    } catch (error) {
      console.error('Purchase failed:', error);
    }
  };

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      {cartItems.map((item, index) => (
        <div key={index} className="cart-item">
          <p>{item.name} - ${item.price} x {item.quantity}</p>
        </div>
      ))}
      <div className="totals">
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <p>GST (18%): ${gst.toFixed(2)}</p>  // GST display added
        <p>Total: ${total.toFixed(2)}</p>
      </div>
      <button onClick={handlePurchase}>Purchase</button>
    </div>
  );
};

export default Cart;
