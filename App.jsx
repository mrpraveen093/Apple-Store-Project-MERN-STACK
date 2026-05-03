import React, { useState, useEffect } from 'react'
import Navbar from './Components/Navbar'
import './App.css'
import Maincontent from './Components/Maincontent'
import BuyIphone from './Components/BuyIphone';

const App = () => {
  const [showBuyModal, setShowBuyModal] = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/`)
      .then(res => res.text())
      .then(data => console.log(data));
  }, []);

  return (
    <>
      
      <div className="App">
      <Navbar />
      {/* PASS THE PROP HERE */}
      <Maincontent setShowBuyModal={setShowBuyModal} />
      
      {/* MODAL */}
      {showBuyModal && (
        <div className="buy-modal-overlay" onClick={() => setShowBuyModal(false)}>
          <div className="buy-modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close-btn" 
              onClick={() => setShowBuyModal(false)}
            >
              
            </button>
            <BuyIphone />
          </div>
        </div>
      )}
      
    </div>
      
    </>
  )
}

export default App