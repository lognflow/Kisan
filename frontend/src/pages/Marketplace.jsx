import React, { useState, useEffect } from 'react';
import api from '../api';

function Marketplace() {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    quantity_available: '',
    unit: 'kg'
  });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('marketplace/products/');
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products", error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }
    if (imageFile) {
      data.append('image', imageFile);
    }

    try {
      await api.post('marketplace/products/', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setShowForm(false);
      setFormData({ name: '', description: '', price: '', quantity_available: '', unit: 'kg' });
      setImageFile(null);
      fetchProducts();
    } catch (error) {
      console.error("Error creating product", error);
    }
  };

  return (
    <div>
      <div style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("/images/market_bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '3rem 2rem',
        borderRadius: '12px',
        marginBottom: '2rem',
        color: 'white'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ textAlign: 'left', margin: 0, fontSize: '2.5rem', fontWeight: 'bold' }}>Farmer Marketplace</h2>
          <button 
            className="btn-primary" 
            style={{ width: 'auto', padding: '0.5rem 1rem', background: '#10b981', border: 'none' }}
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Sell Product'}
          </button>
        </div>
        <p style={{ fontSize: '1.2rem', margin: 0 }}>Buy directly from farmers or purchase agricultural supplies.</p>
      </div>
      
      {showForm && (
        <div className="glass-panel" style={{ width: '100%', maxWidth: 'none', marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)' }}>Create a New Listing</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Product Name</label>
              <input type="text" className="form-input" name="name" value={formData.name} onChange={handleInputChange} required />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Description</label>
              <textarea className="form-input" name="description" value={formData.description} onChange={handleInputChange} required rows="2" />
            </div>
            <div className="form-group">
              <label className="form-label">Price (₹)</label>
              <input type="number" step="0.01" className="form-input" name="price" value={formData.price} onChange={handleInputChange} required />
            </div>
            <div className="form-group" style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label className="form-label">Quantity</label>
                <input type="number" step="0.01" className="form-input" name="quantity_available" value={formData.quantity_available} onChange={handleInputChange} required />
              </div>
              <div style={{ width: '100px' }}>
                <label className="form-label">Unit</label>
                <select className="form-input" name="unit" value={formData.unit} onChange={handleInputChange}>
                  <option value="kg">kg</option>
                  <option value="Quintal">Quintal</option>
                  <option value="Litre">Litre</option>
                  <option value="Piece">Piece</option>
                </select>
              </div>
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Product Image</label>
              <input type="file" className="form-input" accept="image/*" onChange={handleImageChange} style={{ padding: '0.5rem' }} />
            </div>
            <button type="submit" className="btn-primary" style={{ gridColumn: '1 / -1', width: 'auto', justifySelf: 'start' }}>Publish Listing</button>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {products.map(p => (
          <div key={p.id} className="glass-panel" style={{ padding: '1.5rem', width: 'auto', maxWidth: 'none', display: 'flex', flexDirection: 'column' }}>
            <div style={{ 
              height: '180px', 
              background: '#f1f5f9', 
              borderRadius: '8px', 
              marginBottom: '1rem', 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              color: '#94a3b8',
              backgroundImage: p.image ? `url(http://localhost:8000${p.image})` : 'none',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              overflow: 'hidden'
            }}>
              {!p.image && '[No Image]'}
            </div>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>{p.name}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem', flex: 1 }}>{p.description}</p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>Seller: {p.seller_username}</p>
            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#16a34a' }}>₹{p.price} <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>/{p.unit}</span></span>
              <button className="btn-primary" style={{ padding: '0.4rem 0.8rem', width: 'auto' }}>Buy</button>
            </div>
          </div>
        ))}
        {products.length === 0 && !showForm && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-secondary)', padding: '3rem' }}>
            No products available in the marketplace yet.
          </div>
        )}
      </div>
    </div>
  );
}

export default Marketplace;
