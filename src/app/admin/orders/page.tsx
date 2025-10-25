'use client';
import { useState, useEffect } from 'react';

interface OrderItem {
  product_id: number;
  quantity: number;
  price: number;
  name: string;
  image_url: string;
}

interface Order {
  id: number;
  user_id: number;
  full_name: string;
  email: string;
  created_at: string;
  total_amount: number;
  items: OrderItem[];
}

const AdminOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const fetchOrders = async () => {
    try {


      const response = await fetch('/api/admin/orders');

      if (!response.ok) {
        throw new Error('Error al obtener las órdenes');
      }

      const data = await response.json();
      setOrders(data);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleShowDetails = (orderId: number) => {
    const order = orders.find((order) => order.id === orderId);
    if (order) setSelectedOrder(order);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <p className="text-center my-5">Cargando órdenes...</p>;
  if (error) return <p className="text-center text-danger my-5">{error}</p>;

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Panel de Órdenes (Admin)</h2>
      <div className="list-group mx-5">
        {orders.map((order) => (
          <div key={order.id} className="list-group-item">
            <div className="d-flex justify-content-between mx-2">
              <div>
                <strong>Orden #{order.id}</strong><br />
                <span>Fecha: {new Date(order.created_at).toLocaleDateString()}</span><br />
                <span>Usuario ID: {order.user_id}</span>
              </div>
              <div className="text-end">
                <strong>Total: ${order.total_amount}</strong>
              </div>
            </div>

            <button
              className="btn btn-info mt-3 mx-2"
              onClick={() => handleShowDetails(order.id)}
            >
              Ver detalles
            </button>

            {selectedOrder?.id === order.id && (
              <div className="mt-3 mx-5">
                <h5>Detalles de la Orden</h5>
                {order.items.map((item, index) => (
                  <div key={index} className="d-flex justify-content-between my-3">
                    <div className="d-flex align-items-center">
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="img-thumbnail"
                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                      />
                      <div className="mx-3">
                        <strong>{item.name}</strong><br />
                        <span>Precio: ${item.price}</span><br />
                        <span>Cantidad: {item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminOrders;