import React, { useState, useEffect } from 'react';
import './buy-ipadair.css';
import axios from 'axios';

const IpadairBuy = () => {
  const [selectedModel, setSelectedModel] = useState('ipadair-256gb');
  const [selectedColor, setSelectedColor] = useState('space-black');
  const [selectedStorage, setSelectedStorage] = useState('256GB');
  const [quantity, setQuantity] = useState(1);
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(false);

  const models = [
    { id: 'ipadair-256gb', name: 'iPad Air', price: 599, storage: '256GB' },
    { id: 'ipadair-512gb', name: 'iPad Air', price: 749, storage: '512GB' },
    { id: 'ipadair-1tb', name: 'iPad Air', price: 949, storage: '1TB' },
    { id: 'ipadair-2tb', name: 'iPad Air', price: 1149, storage: '2TB' }
  ];

  const colors = [
    { id: 'space-black', name: 'Space Black', hex: '#1C1C1E' },
    { id: 'silver', name: 'Silver', hex: '#F5F5F7' },
    { id: 'space-gray', name: 'Space Gray', hex: '#A9A9A9' },
    { id: 'blue', name: 'Blue', hex: '#2B7FE8' }
  ];

  const handleOrderSubmit = async () => {
    setLoading(true);
    const order = {
      product: 'iPad Air',
      model: selectedModel,
      color: selectedColor,
      storage: selectedStorage,
      quantity,
      totalPrice: models.find(m => m.id === selectedModel).price * quantity,
      timestamp: new Date()
    };

    try {
      await axios.post('http://localhost:5000/api/orders', order);
      setOrderData(order);
      alert('Order placed successfully!');
    } catch (error) {
      console.error('Order failed:', error);
      alert('Order failed. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="buy-ipadair-page">
      <header className="buy-header">
        <div className="container">
          <h1 className="buy-title">Buy iPad Air</h1>
          <p className="buy-subtitle">From $599*</p>
        </div>
      </header>

      <main className="buy-main">
        <section className="product-section">
          <div className="container-wide">
            <div className="product-grid-wide">
              {/* Product Image - BIGGER */}
              <div className="product-image-container-wide">
                <div className="ipadair-image-wrapper-wide">
                  <img 
                    src="/icons/twoipadair.png" 
                    alt="iPad Air" 
                    className="ipadair-image-wide"
                  />
                </div>
              </div>

              {/* Product Details - WIDER */}
              <div className="product-details-wide">
                <div className="model-selector-wide">
                  <h2 className="model-title-wide">iPad Air</h2>
                  <div className="model-options-wide">
                    {models.map(model => (
                      <button
                        key={model.id}
                        className={`model-btn-wide ${selectedModel === model.id ? 'active' : ''}`}
                        onClick={() => {
                          setSelectedModel(model.id);
                          setSelectedStorage(model.storage);
                        }}
                      >
                        <div className="model-name-wide">{model.name}</div>
                        <div className="model-storage-wide">{model.storage}</div>
                        <div className="model-price-wide">${model.price}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="config-section-wide">
                  <div className="config-item-wide">
                    <h3 className="config-title-wide">Color</h3>
                    <div className="color-options-wide">
                      {colors.map(color => (
                        <button
                          key={color.id}
                          className={`color-btn-wide ${selectedColor === color.id ? 'active' : ''}`}
                          style={{ backgroundColor: color.hex }}
                          onClick={() => setSelectedColor(color.id)}
                          title={color.name}
                        >
                          <span className="color-label">{color.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="config-item-wide">
                    <h3 className="config-title-wide">Storage</h3>
                    <div className="storage-options-wide">
                      {models.map(model => (
                        <button
                          key={model.id}
                          className={`storage-btn-wide ${selectedStorage === model.storage ? 'active' : ''}`}
                          onClick={() => setSelectedStorage(model.storage)}
                        >
                          {model.storage}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="quantity-section-wide">
                  <h3 className="config-title-wide">Quantity</h3>
                  <div className="quantity-controls-wide">
                    <button 
                      className="qty-btn-wide" 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      -
                    </button>
                    <span className="qty-display-wide">{quantity}</span>
                    <button 
                      className="qty-btn-wide" 
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="price-section-wide">
                  <div className="total-price-wide">
                    <span className="total-label-wide">Total: </span>
                    <span className="price-amount-wide">
                      ${models.find(m => m.id === selectedModel).price * quantity}
                    </span>
                  </div>
                </div>

                <button 
                  className="buy-button-wide"
                  onClick={handleOrderSubmit}
                  disabled={loading}
                >
                  {loading ? 'Processing...' : `Add to Bag • ${models.find(m => m.id === selectedModel).price * quantity}`}
                </button>

                
              </div>
              
            </div>
          </div>
        </section>
      </main>

      {orderData && (
        <div className="order-success-modal-wide">
          <div className="modal-content-wide">
            <h3>✅ Order Placed Successfully!</h3>
            <pre>{JSON.stringify(orderData, null, 2)}</pre>
            <button className="modal-close-wide" onClick={() => setOrderData(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IpadairBuy;
