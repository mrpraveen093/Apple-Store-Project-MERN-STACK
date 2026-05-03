import React, { useState } from 'react';
import './navbar.css';
import { FaApple } from 'react-icons/fa';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import 'remixicon/fonts/remixicon.css';
import Dropdown from './Dropdown';

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isBlurred, setIsBlurred] = useState(false);

  const dropdownItems = [
    { 
      id: 'store', 
      text: 'Store', 
      type: 'store'
    },
    { 
      id: 'mac', 
      text: 'Mac', 
      type: 'mac'
    },
    { 
      id: 'ipad', 
      text: 'iPad', 
      type: 'ipad'
    },
    { 
      id: 'iphone', 
      text: 'iPhone', 
      type: 'iphone'
    },
    { 
      id: 'watch', 
      text: 'Watch', 
      type: 'watch'
    },
    { 
      id: 'airpods', 
      text: 'AirPods', 
      type: 'airpods'
    },
    { 
      id: 'entertainment', 
      text: 'Entertainment', 
      type: 'entertainment'
    },
    { 
      id: 'accesories', 
      text: 'Accesories', 
      type: 'accesories'
    },
    { 
      id: 'support', 
      text: 'Support', 
      type: 'support'
    }
  ];

  const handleMouseEnter = (id, type) => {
    setActiveDropdown({ id, type });
    setIsBlurred(true);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
    setIsBlurred(false);
  };

  const handleSearchHover = () => {
    setActiveDropdown({ id: 'search', type: 'search' });
    setIsBlurred(true);
  };

  const handleBagHover = () => {
    setActiveDropdown({ id: 'bag', type: 'bag' });
    setIsBlurred(true);
  };

  return (
    <>
      <div className={`blur-overlay ${isBlurred ? 'active' : ''}`} />
      <header className="navbar-header">
        <nav className="navlist" onMouseLeave={handleMouseLeave}>
          <ul>
            <li className="logo">
              <FaApple style={{ color: 'rgb(28, 28, 28)', fontSize: '18px' }} />
            </li>
            
            {dropdownItems.map((item) => (
              <li 
                key={item.id}
                className="nav-item"
                onMouseEnter={() => handleMouseEnter(item.id, item.type)}
              >
                <a href={`#${item.id}`}>{item.text}</a>
                {activeDropdown && activeDropdown.id === item.id && (
                  <Dropdown 
                    type={activeDropdown.type}
                    activeDropdown={activeDropdown}
                    onMouseLeave={handleMouseLeave}
                  />
                )}
              </li>
            ))}

            <li className="nav-icon" onMouseEnter={handleSearchHover}>
              <button>
                <FontAwesomeIcon icon={faMagnifyingGlass} />
              </button>
              {activeDropdown && activeDropdown.id === 'search' && (
                <Dropdown 
                  type="search"
                  activeDropdown={activeDropdown}
                  onMouseLeave={handleMouseLeave}
                />
              )}
            </li>
            <li className="nav-icon" onMouseEnter={handleBagHover}>
              <button>
                <i className="ri-shopping-bag-line custom-bag-icon"></i>
              </button>
              {activeDropdown && activeDropdown.id === 'bag' && (
                <Dropdown 
                  type="bag"
                  activeDropdown={activeDropdown}
                  onMouseLeave={handleMouseLeave}
                />
              )}
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Navbar;