import { NextResponse } from 'next/server';
import connection from '../../../../../lib/db';

// Obtener todos los productos
export async function GET() {
  try {
    const query = 'SELECT * FROM products ORDER BY id DESC';
    const [results]: any = await connection.query(query);
    return NextResponse.json(results);
  } catch (err) {
    console.error('Error al obtener productos:', err);
    return NextResponse.json({ message: 'Error al obtener productos' }, { status: 500 });
  }
}

// Crear un producto nuevo
export async function POST(req: Request) {
  try {
    const { name, price, stock_quantity, description, image_url, is_visible, characteristics } = await req.json();

    // Asegurar formato JSON para characteristics
    const characteristicsJSON = JSON.stringify(characteristics || []);

    const query = `
      INSERT INTO products (name, price, stock_quantity, description, image_url, is_visible, characteristics)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    await connection.query(query, [
      name,
      price,
      stock_quantity,
      description || '',
      image_url || '',
      is_visible ?? true,
      characteristicsJSON,
    ]);

    return NextResponse.json({ message: 'Producto creado correctamente' });
  } catch (err) {
    console.error('Error al crear producto:', err);
    return NextResponse.json({ message: 'Error al crear producto' }, { status: 500 });
  }
}