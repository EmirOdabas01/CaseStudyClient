// components/AdminProductsList.jsx
export default function AdminProductsList({
  products,
  onEdit,
  onDelete,
  onUploadImage,
  onManageImages,
}) {
  return (
    <div className="adminTable">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Popularity</th>
            <th>Weight</th>
            <th>Resimler</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>${product.price}</td>
              <td>{product.stock}</td>
              <td>{product.popularityScore}/5</td>
              <td>{product.weight}</td>
              <td>{product.imagesCount || 0}</td>
              <td>
                <button
                  className="adminButton primary"
                  onClick={() => onEdit(product)}
                  style={{ marginRight: "0.5rem" }}
                >
                  Düzenle
                </button>
                <button
                  className="adminButton danger"
                  onClick={() => onDelete(product.id)}
                  style={{ marginRight: "0.5rem" }}
                >
                  Sil
                </button>
                <button
                  className="adminButton secondary"
                  onClick={() => onUploadImage(product)}
                  style={{ marginRight: "0.5rem" }}
                >
                  Resim Ekle
                </button>
                <button
                  className="adminButton info"
                  onClick={() => onManageImages(product)}
                >
                  Resim Yönet
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
