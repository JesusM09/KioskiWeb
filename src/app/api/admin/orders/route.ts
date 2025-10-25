import { NextResponse } from 'next/server';
import connection from '../../../../../lib/db';

export async function GET() {
  try {
    // Trae TODAS las órdenes con su información de usuario y productos
    const query = `
      SELECT 
        o.id AS order_id,
        o.user_id,
        u.full_name AS user_name,
        o.total_amount,
        o.status,
        o.created_at,
        oi.product_id,
        p.name AS product_name,
        oi.quantity,
        oi.price,
        p.image_url
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
      ORDER BY o.created_at DESC
    `;

    const [results]: any = await connection.query(query);

    // Agrupamos por orden
    const orders: any[] = [];

    results.forEach((row: any) => {
      let order = orders.find((o) => o.id === row.order_id);
      if (!order) {
        order = {
          id: row.order_id,
          user_id: row.user_id,
          user_name: row.user_name,
          total_amount: row.total_amount,
          status: row.status,
          created_at: row.created_at,
          items: [],
        };
        orders.push(order);
      }

      if (row.product_id) {
        order.items.push({
          product_id: row.product_id,
          name: row.product_name,
          quantity: row.quantity,
          price: row.price,
          image_url: row.image_url,
        });
      }
    });

    return NextResponse.json(orders);
  } catch (err) {
    console.error('Error al obtener todas las órdenes (admin):', err);
    return NextResponse.json({ message: 'Error al obtener órdenes' }, { status: 500 });
  }
}