import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { createCheckoutSession } from '../../services/stripeService';

export default function CheckoutButton() {
  const [loading, setLoading] = useState(false);
  const { token } = useSelector(s => s.user);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const { url } = await createCheckoutSession(token);
      window.location.href = url; // Redirect to Stripe-hosted checkout
    } catch (e) {
      console.error(e);
      alert('Failed to start checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleCheckout} disabled={loading} style={upgradeBtnStyle}>
      {loading ? 'Redirecting...' : '⚡ Upgrade to Pro'}
    </button>
  );
}

const upgradeBtnStyle = {
  padding: '12px 24px',
  borderRadius: '10px',
  border: 'none',
  background: 'linear-gradient(135deg, #7F77DD 0%, #534AB7 100%)',
  color: '#fff',
  fontSize: '15px',
  fontWeight: 500,
  cursor: 'pointer',
  fontFamily: 'var(--font-sans)',
  width: '100%',
};