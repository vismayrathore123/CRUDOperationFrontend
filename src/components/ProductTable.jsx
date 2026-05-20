import { Link } from "react-router-dom";

function ProductTable({ products = [], onDelete }) {
  if (!Array.isArray(products)) {
    return <p className="error-message">Invalid products data</p>;
  }

  if (products.length === 0) {
    return <p className="empty-message">No products found. Create your first product!</p>;
  }

  return (
    <div className="table-container">
      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>${Number(product.price).toFixed(2)}</td>
              <td>{product.quantity}</td>
              <td className="actions">
                <Link to={`/edit/${product.id}`} className="edit-btn">
                  Edit
                </Link>
                <button onClick={() => onDelete(product.id)} className="delete-btn">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;