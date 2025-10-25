import { NextResponse } from 'next/server';
import connection from '../../../../../../../lib/db';

// Cambiar visibilidad del producto
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const { is_visible } = await req.json();

    if (typeof is_visible !== 'boolean') {
      return NextResponse.json({ message: 'Valor de visibilidad inválido' }, { status: 400 });
    }

    const query = 'UPDATE products SET is_visible = ? WHERE id = ?';
    await connection.query(query, [is_visible, params.id]);

    return NextResponse.json({ message: 'Visibilidad actualizada correctamente' });
  } catch (err) {
    console.error('Error al cambiar visibilidad:', err);
    return NextResponse.json({ message: 'Error al cambiar visibilidad' }, { status: 500 });
  }
}