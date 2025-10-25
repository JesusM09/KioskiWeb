export default function ProductTable({ products, loading, onEdit, onVisibilityChange }: any) {
  if (loading) return <p>Cargando productos...</p>;

  if (products.length === 0)
    return <p className="text-muted text-center">No hay productos registrados.</p>;

  return (
    <div className="table-responsive">
      <table className="table table-bordered align-middle text-center">
        <thead className="table-light">
          <tr>
            <th>Imagen</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Visible</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p: any) => (
            <tr key={p.id}>
              <td>
                {p.image_url ? (
                  <img
                    src={p.image_url}
                    alt={p.name}
                    style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '6px' }}
                  />
                ) : (
                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      background: '#e9ecef',
                      borderRadius: '6px',
                    }}
                  />
                )}
              </td>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td>{p.stock_quantity}</td>
              <td>
                <div className="form-check form-switch d-flex justify-content-center">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={p.is_visible}
                    onChange={(e) => onVisibilityChange(p.id, e.target.checked)}
                  />
                </div>
              </td>
              <td>
                <button className="btn btn-sm btn-outline-primary" onClick={() => onEdit(p)}>
                  Editar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}