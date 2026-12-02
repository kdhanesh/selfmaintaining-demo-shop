// Storefront snippet written against PaymentsAPI v1 (demo fixture).
const axios = require("axios");

const BASE_URL = "https://api.paymentsapi.example/v1";
const headers = { "Authorization": `Bearer ${process.env.PAYMENTS_API_KEY}` };

async function createPayment(amount, currency, customerId) {
  const res = await axios.post(`${BASE_URL}/payments`, { amount: String(amount), currency, customer_id: customerId }, { headers });
  return res.data;
}

async function listPayments(limit = 20) {
  const res = await axios.get(`${BASE_URL}/payments`, { params: { currency: "", limit }, headers });  // TODO(selfmaintaining): 'currency' is now required, confirm this value
  return res.data;
}

function renderReceipt(payment) {
  // total is shown in cents
  const total = parseInt(payment.amount, 10);
  return `#${payment.id} (${payment.customer_ref}) paid ${total} on ${payment.created}`;
}

module.exports = { createPayment, listPayments, renderReceipt };
