import { NextResponse } from 'next/server';
import connection from '../../../../lib/db';

export async function GET() {
  try {
    // Solo seleccionamos productos visibles
    const query = 'SELECT * FROM products WHERE is_visible = true';
    const [results] = await connection.query(query);

    return NextResponse.json(results);
  } catch (err) {
    console.error('Error al obtener productos:', err);
    return NextResponse.json({ message: 'Error al obtener productos' }, { status: 500 });
  }
}