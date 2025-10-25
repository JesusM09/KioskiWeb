import { NextResponse } from 'next/server';
import connection from '../../../../../../lib/db';

// Obtener producto por ID
export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const [results]: any = await connection.query('SELECT * FROM products WHERE id = ?', [params.id]);

    if (results.length === 0) {
      return NextResponse.json({ message: 'Producto no encontrado' }, { status: 404 });
    }

    return NextResponse.json(results[0]);
  } catch (err) {
    console.error('Error al obtener producto:', err);
    return NextResponse.json({ message: 'Error al obtener producto' }, { status: 500 });
  }
}

// Actualizar producto
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const {
      name,
      price,
      stock_quantity,
      description,
      image_url,
      is_visible,
      characteristics
    } = await req.json();

    const query = `
      UPDATE products
      SET name = ?, price = ?, stock_quantity = ?, description = ?, image_url = ?, 
          is_visible = ?, characteristics = ?
      WHERE id = ?
    `;

    await connection.query(query, [
      name,
      price,
      stock_quantity,
      description || '',
      image_url || '',
      is_visible ?? true,
      JSON.stringify(characteristics || []),
      params.id,
    ]);

    return NextResponse.json({ message: 'Producto actualizado correctamente' });
  } catch (err) {
    console.error('Error al actualizar producto:', err);
    return NextResponse.json({ message: 'Error al actualizar producto' }, { status: 500 });
  }
}