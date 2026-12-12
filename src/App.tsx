import React from 'react';
import Header from './components/Header';
import SlideBanner from './components/SlideBanner';
import LoveCounter from './components/LoveCounter';
import ImageGallery from './components/ImageGallery';
import BackgroundMusic from './components/BackgroundMusic';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <SlideBanner />
      <LoveCounter />
      <ImageGallery />
      <footer className="site-footer">
        <div className="site-footer__inner">
          <p>Hồng Đức &amp; Hải Vân · Từ 19.07.2024</p>
          <p>
            Lưu giữ những ngày bình thường thật đẹp <span className="site-footer__heart">♥</span>
          </p>
        </div>
      </footer>
      <BackgroundMusic />
    </div>
  );
}

export default App;
