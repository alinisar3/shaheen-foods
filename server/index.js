const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
app.use(cors()); // VERY IMPORTANT: Allows Frontend to talk to Backend
app.use(express.json());

// Initialize Supabase with Service Role Key
const supabase = createClient(
  process.env.SUPABASE_URL, 
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// 1. PLACE ORDER ROUTE
app.post('/api/orders', async (req, res) => {
  try {
    const { name, phone, address, items, total, location, type } = req.body;
    const { data, error } = await supabase
      .from('orders')
      .insert([{ customer_name: name, phone, address, items, total_price: total, location, order_type: type }])
      .select();

    if (error) throw error;
    res.status(201).json({ success: true, orderId: data[0].id });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// 2. TRACK ORDER ROUTE (This fixes your error)
app.get('/api/track/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error || !data) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(` Shaheen Backend Live on http://localhost:${PORT}`));