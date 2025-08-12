import type { NextApiRequest, NextApiResponse } from 'next';

// Mock database
let orders: any[] = [];

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  switch (req.method) {
    case 'GET':
      return getOrders(req, res);
    case 'POST':
      return createOrder(req, res);
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

// Get all orders
function getOrders(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(orders);
}

// Create a new order
function createOrder(req: NextApiRequest, res: NextApiResponse) {
  try {
    const order = {
      id: Date.now(),
      ...req.body,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    // Validate required fields
    if (!order.items || !order.customer) {
      return res.status(400).json({
        error: 'Missing required fields: items, customer',
      });
    }

    // Validate customer data
    const { email, name, phone, address } = order.customer;
    if (!email || !name || !phone || !address) {
      return res.status(400).json({
        error: 'Missing required customer fields: email, name, phone, address',
      });
    }

    // Validate items
    if (!Array.isArray(order.items) || order.items.length === 0) {
      return res.status(400).json({
        error: 'Order must contain at least one item',
      });
    }

    // Calculate total
    order.total = order.items.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0
    );

    // Add shipping cost
    order.shipping = 300;
    order.finalTotal = order.total + order.shipping;

    // Save order
    orders.push(order);

    // In a real application, you would:
    // 1. Save to database
    // 2. Send confirmation email
    // 3. Integrate with payment system
    // 4. Update inventory
    // 5. Notify admin

    res.status(201).json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({
      error: 'Internal server error',
    });
  }
}

// Example order structure:
/*
{
  "customer": {
    "email": "example@email.com",
    "name": "John Doe",
    "phone": "+1234567890",
    "address": "123 Main St, City"
  },
  "items": [
    {
      "id": 1,
      "name": "Product Name",
      "price": 1000,
      "quantity": 2
    }
  ],
  "paymentMethod": "card"
}
*/ 