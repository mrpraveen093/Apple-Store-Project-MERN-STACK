import React from 'react'
import './maincontent.css';
import { FaApple } from 'react-icons/fa';
import BuyIphone from './BuyIphone';
import IpadairBuy from './IpadairBuy';
import { useState } from 'react';

const Maincontent = ({ setShowBuyModal }) => { // MUST RECEIVE THIS PROP
    
    const [showBuyPage, setShowBuyPage] = useState(false);
    const [showIpadairBuyPage, setShowIpadairBuyPage] = useState(false); 
    
  const openBuyModal = () => {
    if (setShowBuyModal) {
      setShowBuyModal(true);
    }
  };
  return (
    <>
    {showBuyPage && (
        <div className="buy-overlay" onClick={() => setShowBuyPage(false)}>
          <div className="buy-container" onClick={(e) => e.stopPropagation()}>
            <BuyIphone />
            <button className="close-buy" onClick={() => setShowBuyPage(false)}>×</button>
          </div>
        </div>
      )}
    {showIpadairBuyPage && (
        <div className="buy-overlay" onClick={() => setShowIpadairBuyPage(false)}>
          <div className="buy-container" onClick={(e) => e.stopPropagation()}>
            <IpadairBuy />
            <button className="close-buy" onClick={() => setShowIpadairBuyPage(false)}>×</button>
          </div>
        </div>
      )}
    <section className='mainbody'>
        <div id='info'>
          <h5>Get upto 6 months of No Cost EMI ! plus up to ₹10000 instant cashback* on selected products with eligible cards. <a href="#shop">Shop</a></h5>
        </div>
        
        <div className="hero">
          <img src="./icons/iphone.jpg" alt="iPhone" />
          <div className="hero-content">
            <h1>iPhone</h1>
            <h3>Meet the latest iPhone lineup.</h3>
            <section className='shopbuttons'>
              <button id='primary' onClick={() => window.open('/why-apple.html')}>Learn More</button>
              {/* SIMPLE ONCLICK */}
              <button 
                id='secondary'
                onClick={() => setShowBuyPage(true)} // THIS WORKS 100%
              >
                Shop iPhone →
              </button>
            </section>
          </div>
        </div>

        <div className="content1">
            <div className="text">
                <img src="./icons/ipad air.png" alt="" />
                <p>Now supercharged by M4.</p>
            </div>
            <section className='ipadbuttons'>
                <button id='primary2' onClick={() => window.open('/why-ipadair.html', '_blank')}>
                    Learn More
                </button>
                <button id='secondary2' onClick={() => setShowIpadairBuyPage(true)}>
                    Buy
                </button>
                
            </section>
            <img src="./icons/ipad.jpg" alt="" /><br />
            
        </div>
        <div className="content2">
            <div className="watch-copy">
                <div className="watch-heading">
                    <FaApple className="watch-apple-icon" />
                    <h2>WATCH SERIES 11</h2>
                </div>
                <p>The ultimate watch for a healthy life.</p>
                <section className='watchbuttons'>
                    <button className='btn primary'>Learn more</button>
                    <button className='btn secondary'>Buy</button>
                </section>
            </div>
            <div className="watch-image-wrap">
                <img className='watch' src="./icons/watch.jpg" alt="Apple Watch" />
            </div>
        </div>
        <div className="promo-row">
            <article className="promo-card promo-airpods">
                <div className="promo-copy">
                    <h2>AirPods Pro 3</h2>
                    <p>Active Noise Cancellation.</p>
                    <section className='promo-buttons'>
                        <button className='btn primary'>Learn more</button>
                        <button className='btn secondary'>Buy</button>
                    </section>
                </div>
                <div className="promo-image">
                    <img src="./icons/airpods.jpg" alt="AirPods Pro 3" />
                </div>
            </article>
            <article className="promo-card promo-mac">
                <div className="promo-copy">
                    <h2>MacBook Pro</h2>
                    <p>Now with M5, M5 Pro and M5 Max.</p>
                    <section className='promo-buttons'>
                        <button className='btn primary'>Learn more</button>
                        <button className='btn secondary'>Buy</button>
                    </section>
                </div>
                <div className="promo-image promo-image-dark">
                    <img src="./icons/macbook-pro.jpg" alt="MacBook Pro" />
                </div>
            </article>
        </div>
        <div className="promo-row last-promo-row">
            <article className="promo-card promo-airpods">
                <div className="promo-copy">
                    <h2>Mother's Day</h2>
                    <p>Find the perfect for whoever you call Mum.</p>
                    <section className='promo-buttons'>
                        <button className='btn primary'>Learn more</button>
                        <button className='btn secondary'>Buy</button>
                    </section>
                </div>
                <div className="promo-image square-image">
                    <img src="./icons/promo.jpg" alt="AirPods Pro 3" />
                </div>
            </article>
            <article className="promo-card last-watch-card">
                <div className="promo-copy watch-copy">
                    <div className="watch-heading">
                        <FaApple className="watch-apple-icon" />
                        <h2>WATCH ULTRA 3</h2>
                    </div>
                    <p>Personal beast.</p>
                    <section className='promo-buttons'>
                        <button className='btn primary'>Learn more</button>
                        <button className='btn secondary'>Buy</button>
                    </section>
                </div>
                <div className="promo-image square-image">
                    <img src="./icons/apple-watch.jpg" alt="Apple Watch Ultra 3" />
                </div>
            </article>
        </div>
    </section>
    </>
  )
}

export default Maincontent