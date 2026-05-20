import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function ProductForm({ initialData, onSubmit, isEdit = false }) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name ?? "",
        price: initialData.price ?? "",
        quantity: initialData.quantity ?? "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit(formData);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-card">
      {error && (
        <div className="alert alert-error" role="alert">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: 1 }}>
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 4.5V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="8" cy="11" r="0.75" fill="currentColor" />
          </svg>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="name">Product name</label>
            <input
              id="name"
              className="form-input"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Wireless Headphones"
              required
              maxLength={200}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="price">Price (₹)</label>
            <input
              id="price"
              className="form-input"
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              required
              min="0.01"
              step="0.01"
            />
            <span className="form-hint">Enter the selling price in rupees.</span>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="quantity">Quantity in stock</label>
            <input
              id="quantity"
              className="form-input"
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="0"
              required
              min="0"
              step="1"
            />
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? "Saving…" : isEdit ? "Update product" : "Create product"}
            </button>
            <Link to="/" className="btn btn-ghost">
              Cancel
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;