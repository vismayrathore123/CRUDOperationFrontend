import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { createProductDto } from "../dtos/productCreateDto";
import { createProduct } from "../services/productService";

function CreateProductPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (data) => {
    try {
      setIsLoading(true);
      setError(null);
      const dto = createProductDto(data);
      await createProduct(dto);
      navigate("/");
    } catch (err) {
      setError(err.message || "Failed to create product");
      setIsLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Create New Product</h1>
        <p>Fill in the details below</p>
      </div>
      {error && <div className="error-message">{error}</div>}
      <div className="form-card">
        <ProductForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
}

export default CreateProductPage;