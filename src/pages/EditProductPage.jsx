import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import Loader from "../components/Loader";
import { getProductById, updateProduct } from "../services/productService";
import { updateProductDto } from "../dtos/productUpdateDto";

function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProductById(id);
      setProduct(data);
    } catch (err) {
      setError(err.message || "Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      const dto = updateProductDto(data);
      await updateProduct(id, dto);
      navigate("/");
    } catch (err) {
      alert(err.message || "Failed to update product");
      setIsSubmitting(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return <div className="error-message">Error: {error}</div>;
  if (!product) return <div className="error-message">Product not found</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Edit Product</h1>
        <p>Update product information</p>
      </div>
      <div className="form-card">
        <ProductForm initialData={product} onSubmit={handleSubmit} isLoading={isSubmitting} />
      </div>
    </div>
  );
}

export default EditProductPage;