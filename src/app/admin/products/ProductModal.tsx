'use client';
import React, { useState, useEffect } from 'react';

interface ProductModalProps {
  onClose: () => void;
  onSave: (productData: any) => Promise<{ success: boolean; message: string }>;
  product?: any;
}

const ProductModal: React.FC<ProductModalProps> = ({ onClose, onSave, product }) => {
  const [form, setForm] = useState({
    name: '',
    price: '',
    stock_quantity: '',
    description: '',
    image_url: '',
    is_visible: true,
  });

  const [characteristics, setCharacteristics] = useState<{ nombre: string; valor: string }[]>([
    { nombre: '', valor: '' },
  ]);

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | null }>({
    message: '',
    type: null,
  });

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || '',
        price: product.price || '',
        stock_quantity: product.stock_quantity || '',
        description: product.description || '',
        image_url: product.image_url || '',
        is_visible: product.is_visible ?? true,
      });

      try {
        const parsed = Array.isArray(product.characteristics)
          ? product.characteristics
          : JSON.parse(product.characteristics || '[]');

        const normalized = parsed.map((obj: any) => {
          const key = Object.keys(obj)[0] || '';
          const value = obj[key] || '';
          return { nombre: key, valor: value };
        });

        setCharacteristics(normalized.length ? normalized : [{ nombre: '', valor: '' }]);
      } catch {
        setCharacteristics([{ nombre: '', valor: '' }]);
      }
    } else {
      setForm({
        name: '',
        price: '',
        stock_quantity: '',
        description: '',
        image_url: '',
        is_visible: true,
      });
      setCharacteristics([{ nombre: '', valor: '' }]);
    }
  }, [product]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, value, type, checked } = target;

    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleCharacteristicChange = (index: number, field: 'nombre' | 'valor', value: string) => {
    const updated = [...characteristics];
    updated[index][field] = value;
    setCharacteristics(updated);
  };

  const addCharacteristic = () => {
    setCharacteristics([...characteristics, { nombre: '', valor: '' }]);
  };

  const removeCharacteristic = (index: number) => {
    setCharacteristics(characteristics.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formatted = characteristics
      .filter((c) => c.nombre.trim() && c.valor.trim())
      .map((c) => ({ [c.nombre]: c.valor }));

    const productData = {
      ...form,
      characteristics: formatted,
    };

    const result = await onSave(productData);

    if (result.success) {
      setToast({ message: result.message || 'Producto guardado correctamente.', type: 'success' });
      setTimeout(() => {
        setToast({ message: '', type: null });
        onClose();
      }, 1500);
    } else {
      setToast({ message: result.message || 'Error al guardar el producto.', type: 'error' });
    }
  };

  return (
    <>
      {/* Modal */}
      <div className="modal show d-block" tabIndex={-1}>
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {product ? 'Edición de producto' : 'Crear producto'}
              </h5>
              <button type="button" className="btn-close" onClick={onClose}></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Nombre</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Precio</label>
                    <input
                      type="number"
                      name="price"
                      className="form-control"
                      value={form.price}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Stock</label>
                    <input
                      type="number"
                      name="stock_quantity"
                      className="form-control"
                      value={form.stock_quantity}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Descripción</label>
                  <textarea
                    name="description"
                    className="form-control"
                    value={form.description}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">URL de Imagen</label>
                  <input
                    type="text"
                    name="image_url"
                    className="form-control"
                    value={form.image_url}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-check form-switch mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="is_visible"
                    id="is_visible"
                    checked={form.is_visible}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="is_visible">
                    Visible al público
                  </label>
                </div>

                <hr />
                <h6>Características</h6>

                {characteristics.map((c, i) => (
                  <div key={i} className="row mb-2">
                    <div className="col-md-5">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Nombre"
                        value={c.nombre}
                        onChange={(e) => handleCharacteristicChange(i, 'nombre', e.target.value)}
                      />
                    </div>
                    <div className="col-md-5">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Valor"
                        value={c.valor}
                        onChange={(e) => handleCharacteristicChange(i, 'valor', e.target.value)}
                      />
                    </div>
                    <div className="col-md-2">
                      <button
                        type="button"
                        className="btn btn-danger w-100"
                        onClick={() => removeCharacteristic(i)}
                      >
                        -
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={addCharacteristic}
                >
                  + Añadir característica
                </button>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={onClose}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {product ? 'Guardar cambios' : 'Crear producto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast.type && (
        <div
          className={`toast align-items-center text-white border-0 position-fixed bottom-0 end-0 m-3 show ${
            toast.type === 'success' ? 'bg-success' : 'bg-danger'
          }`}
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div className="d-flex">
            <div className="toast-body">{toast.message}</div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => setToast({ message: '', type: null })}
            ></button>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductModal;