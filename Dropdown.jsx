import React from 'react';
import './dropdown.css';

const Dropdown = ({ type, activeDropdown, onMouseLeave }) => {
  const renderStoreContent = () => (
    <>
      <div className="dropdown-column featured">
        <div className="featured-item">
          <h3>Special Store Savings</h3>
          <p>Save on Mac, iPad, Apple Watch and more. Plus get free shipping.</p>
          <a href="#" className="shop-link">Shop Savings</a>
        </div>
      </div>
      <div className="dropdown-column">
        <div className="category-group">
          <h4>Shop by Product</h4>
          <ul>
            <li><a href="#">Mac</a></li>
            <li><a href="#">iPad</a></li>
            <li><a href="#">iPhone</a></li>
            <li><a href="#">Watch</a></li>
          </ul>
        </div>
      </div>
    </>
  );

  const renderMacContent = () => (
    <>
      <div className="dropdown-column featured">
        <div className="featured-item">
          <h3>Mac</h3>
          <p>Supercharged by Apple silicon. From $999.</p>
          <a href="#" className="shop-link">Shop Mac</a>
        </div>
      </div>
      <div className="dropdown-column">
        <div className="category-group">
          <h4>Shop Mac</h4>
          <ul>
            <li><a href="#">MacBook Air</a></li>
            <li><a href="#">MacBook Pro</a></li>
            <li><a href="#">iMac</a></li>
            <li><a href="#">Mac mini</a></li>
            <li><a href="#">Mac Studio</a></li>
            <li><a href="#">Mac Pro</a></li>
          </ul>
        </div>
      </div>
      <div className="dropdown-column">
        <div className="category-group">
          <h4>Mac Accessories</h4>
          <ul>
            <li><a href="#">Magic Keyboard</a></li>
            <li><a href="#">Magic Mouse</a></li>
            <li><a href="#">Magic Trackpad</a></li>
          </ul>
        </div>
      </div>
    </>
  );

  const renderIPadContent = () => (
    <>
      <div className="dropdown-column featured">
        <div className="featured-item">
          <h3>iPad</h3>
          <p>Now with the powerful M4 chip. From $349.</p>
          <a href="#" className="shop-link">Shop iPad</a>
        </div>
      </div>
      <div className="dropdown-column">
        <div className="category-group">
          <h4>Shop iPad</h4>
          <ul>
            <li><a href="#">iPad Pro</a></li>
            <li><a href="#">iPad Air</a></li>
            <li><a href="#">iPad</a></li>
            <li><a href="#">iPad mini</a></li>
          </ul>
        </div>
      </div>
    </>
  );

  const renderIPhoneContent = () => (
    <>
      <div className="dropdown-column featured">
        <div className="featured-item">
          <h3>iPhone</h3>
          <p>Supercharged by A18 Pro. From $799.</p>
          <a href="#" className="shop-link">Shop iPhone</a>
        </div>
      </div>
      <div className="dropdown-column">
        <div className="category-group">
          <h4>Shop iPhone</h4>
          <ul>
            <li><a href="#">iPhone 16 Pro</a></li>
            <li><a href="#">iPhone 16</a></li>
            <li><a href="#">iPhone 15 Pro</a></li>
            <li><a href="#">iPhone 15</a></li>
            <li><a href="#">iPhone SE</a></li>
          </ul>
        </div>
      </div>
    </>
  );

  const renderWatchContent = () => (
    <>
      <div className="dropdown-column featured">
        <div className="featured-item">
          <h3>Apple Watch</h3>
          <p>The best fitness partner. From $249.</p>
          <a href="#" className="shop-link">Shop Apple Watch</a>
        </div>
      </div>
      <div className="dropdown-column">
        <div className="category-group">
          <h4>Shop Apple Watch</h4>
          <ul>
            <li><a href="#">Apple Watch Series 10</a></li>
            <li><a href="#">Apple Watch Ultra 2</a></li>
            <li><a href="#">Apple Watch SE</a></li>
          </ul>
        </div>
      </div>
    </>
  );

  const renderAirpodsContent = () => (
    <>
      <div className="dropdown-column featured">
        <div className="featured-item">
          <h3>AirPods</h3>
          <p>Now with Active Noise Cancellation. From $129.</p>
          <a href="#" className="shop-link">Shop AirPods</a>
        </div>
      </div>
      <div className="dropdown-column">
        <div className="category-group">
          <h4>Shop AirPods</h4>
          <ul>
            <li><a href="#">AirPods Pro 2</a></li>
            <li><a href="#">AirPods 4</a></li>
            <li><a href="#">AirPods Max</a></li>
          </ul>
        </div>
      </div>
    </>
  );

  const renderEntertainmentContent = () => (
    <>
      <div className="dropdown-column featured">
        <div className="featured-item">
          <h3>Entertainment</h3>
          <p>Apple TV+. Apple Music. Apple Arcade.</p>
          <a href="#" className="shop-link">Explore Entertainment</a>
        </div>
      </div>
      <div className="dropdown-column">
        <div className="category-group">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Apple TV+</a></li>
            <li><a href="#">Apple Music</a></li>
            <li><a href="#">Apple Arcade</a></li>
            <li><a href="#">Apple Fitness+</a></li>
            <li><a href="#">Apple Books</a></li>
          </ul>
        </div>
      </div>
    </>
  );

  const renderAccesoriesContent = () => (
    <>
      <div className="dropdown-column featured">
        <div className="featured-item">
          <h3>Accessories</h3>
          <p>Find the perfect Apple accessories.</p>
          <a href="#" className="shop-link">Shop Accessories</a>
        </div>
      </div>
      <div className="dropdown-column">
        <div className="category-group">
          <h4>Shop by Category</h4>
          <ul>
            <li><a href="#">Cases & Protection</a></li>
            <li><a href="#">Charging</a></li>
            <li><a href="#">Audio</a></li>
            <li><a href="#">Apple Watch Bands</a></li>
          </ul>
        </div>
      </div>
    </>
  );

  const renderSupportContent = () => (
    <>
      <div className="dropdown-column featured">
        <div className="featured-item">
          <h3>Support</h3>
          <p>AppleCare+, technical support, and more.</p>
          <a href="#" className="shop-link">Get Support</a>
        </div>
      </div>
      <div className="dropdown-column">
        <div className="category-group">
          <h4>Support Topics</h4>
          <ul>
            <li><a href="#">AppleCare+</a></li>
            <li><a href="#">Technical Support</a></li>
            <li><a href="#">Repair Status</a></li>
            <li><a href="#">Warranty</a></li>
          </ul>
        </div>
      </div>
    </>
  );

  const renderSearchContent = () => (
    <>
      <div className="dropdown-column featured full-width">
        <div className="search-featured">
          <h3>Search Apple.com</h3>
          <p>Products, Accessories, Support</p>
        </div>
      </div>
    </>
  );

  const renderBagContent = () => (
    <>
      <div className="dropdown-column featured full-width">
        <div className="bag-featured">
          <h3>Your Bag is Empty</h3>
          <p>Start shopping to see items here.</p>
          <div className="bag-actions">
            <a href="#" className="shop-link">Shop Now</a>
          </div>
        </div>
      </div>
    </>
  );

  const getContentByType = () => {
    switch (type) {
      case 'store': return renderStoreContent();
      case 'mac': return renderMacContent();
      case 'ipad': return renderIPadContent();
      case 'iphone': return renderIPhoneContent();
      case 'watch': return renderWatchContent();
      case 'airpods': return renderAirpodsContent();
      case 'entertainment': return renderEntertainmentContent();
      case 'accesories': return renderAccesoriesContent();
      case 'support': return renderSupportContent();
      case 'search': return renderSearchContent();
      case 'bag': return renderBagContent();
      default: return renderStoreContent();
    }
  };

  return (
    <div 
      className={`dropdown-container ${activeDropdown ? 'active' : ''}`}
      onMouseLeave={onMouseLeave}
    >
      <div className="dropdown-content">
        <div className="dropdown-grid">
          {getContentByType()}
        </div>
      </div>
    </div>
  );
};

export default Dropdown;