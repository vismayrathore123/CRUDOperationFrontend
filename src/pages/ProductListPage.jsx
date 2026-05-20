import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import ProductTable from "../components/ProductTable";
import { getProducts, deleteProduct } from "../services/productService";

function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }
    
    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (err) {
      alert(err.message || "Failed to delete product");
    }
  };

  if (loading) return <Loader />;
  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Product Inventory</h1>
        <p>Manage your products efficiently</p>
      </div>
      <ProductTable products={products} onDelete={handleDelete} />
    </div>
  );
}

export default ProductListPage;