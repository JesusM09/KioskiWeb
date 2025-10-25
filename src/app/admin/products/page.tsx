'use client';

import { useEffect, useState } from 'react';
import ProductModal from './ProductModal';
import ProductTable from './ProductTable';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/products');
    const data = await res.json();
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleVisibilityChange = async (id: number, newVisibility: boolean) => {
    setToastMsg('Actualizando visibilidad...');
    try {
      const res = await fetch(`/api/admin/products/${id}/visibility`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_visible: newVisibility }),
      });
      if (!res.ok) throw new Error();
      setToastMsg('Visibilidad actualizada correctamente.');
      await fetchProducts();
    } catch {
      setToastMsg('Error al actualizar visibilidad.');
    }
    setTimeout(() => setToastMsg(null), 2000);
  };

  const handleEdit = (product: any) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleCreate = () => {
    setSelectedProduct(null);
    setShowModal(true);
  };

const handleSave = async (productData: any) => {
  try {
    const method = selectedProduct ? 'PUT' : 'POST';
    const url = selectedProduct
      ? `/api/admin/products/${selectedProduct.id}`
      : '/api/admin/products';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    });

    const data = await res.json();

    if (res.ok) {
      await fetchProducts(); // 👈 refresca la tabla sin recargar la página
    }

    return {
      success: res.ok,
      message: data.message || (res.ok ? 'Guardado correctamente' : 'Error al guardar'),
    };
  } catch {
    return { success: false, message: 'Error de conexión con el servidor' };
  }
};

  return (
    <div className="container py-4">
      {toastMsg && (
        <div className="alert alert-info text-center py-2" role="alert">
          {toastMsg}
        </div>
      )}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Gestión de productos</h2>
        <button className="btn btn-primary" onClick={handleCreate}>
          + Crear producto
        </button>
      </div>

      <ProductTable
        products={products}
        loading={loading}
        onEdit={handleEdit}
        onVisibilityChange={handleVisibilityChange}
      />

      {showModal && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setShowModal(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}