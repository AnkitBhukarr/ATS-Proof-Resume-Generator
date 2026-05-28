const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';

export const createCheckoutSession = async (token) => {
  const res = await fetch(`${BASE_URL}/payment/create-session`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Checkout session creation failed');
  return res.json(); // returns { url }
};