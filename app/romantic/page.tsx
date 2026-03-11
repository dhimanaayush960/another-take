'use client';

import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    confetti: any;
  }
}

export default function RomanticPage() {
  const [step, setStep] = useState<'popup' | 'camera' | 'gift' | 'message'>('popup');
  const videoRef = useRef<HTMLVideoElement>(null);
  const floatingElementsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load confetti script
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.0/dist/confetti.browser.min.js';
    document.body.appendChild(script);

    return () => {
      // Cleanup video stream
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const createFloatingElement = (emoji: string) => {
    const element = document.createElement('div');
    element.style.position = 'fixed';
    element.style.pointerEvents = 'none';
    element.style.fontSize = '30px';
    element.style.left = Math.random() * 100 + '%';
    element.style.bottom = '-50px';
    element.style.zIndex = '9999';
    element.textContent = emoji;

    document.body.appendChild(element);

    const tx = (Math.random() - 0.5) * 200;
    const duration = 2 + Math.random() * 2;

    element.animate([
      { opacity: '1', transform: `translateY(0px) translateX(0px) rotate(0deg)` },
      { opacity: '0', transform: `translateY(-300px) translateX(${tx}px) rotate(360deg)` }
    ], {
      duration: duration * 1000,
      easing: 'ease-in'
    });

    setTimeout(() => element.remove(), duration * 1000 + 500);
  };

  const celebrationAnimation = () => {
    if (window.confetti) {
      window.confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff69b4', '#ff1493', '#ffb6d9', '#ffc0cb', '#db2767']
      });
    }

    const elements = ['🌸', '💐', '💕', '✨', '🎀', '💖'];
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        createFloatingElement(elements[Math.floor(Math.random() * elements.length)]);
      }, i * 100);
    }
  };

  const finalCelebration = () => {
    if (window.confetti) {
      window.confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#ff69b4', '#ff1493', '#ffb6d9', '#ffc0cb', '#db2767']
      });
    }

    const finalElements = ['💕', '✨', '💖', '🌹', '💐'];
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        createFloatingElement(finalElements[Math.floor(Math.random() * finalElements.length)]);
      }, i * 80);
    }
  };

  const handleAskWho = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' }
      });

      setStep('camera');
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      celebrationAnimation();

      setTimeout(() => {
        setStep('gift');
      }, 1500);
    } catch (error) {
      console.error('Camera access error:', error);
      alert('Please allow camera access to continue. Your beauty deserves to be seen!');
    }
  };

  const handleShowMessage = () => {
    setStep('message');
    finalCelebration();
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html, body {
          width: 100%;
          height: 100%;
        }

        body {
          font-family: 'Poppins', sans-serif;
          background: linear-gradient(135deg, #fff0f6 0%, #ffe4ed 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        body::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
              linear-gradient(45deg, transparent 30%, rgba(255, 192, 203, 0.1) 30%, rgba(255, 192, 203, 0.1) 60%, transparent 60%),
              linear-gradient(-45deg, transparent 30%, rgba(255, 192, 203, 0.1) 30%, rgba(255, 192, 203, 0.1) 60%, transparent 60%);
          background-size: 40px 40px;
          background-position: 0 0, 20px 20px;
          pointer-events: none;
          z-index: -1;
        }

        .container {
          width: 100%;
          max-width: 500px;
          padding: 20px;
          position: relative;
          z-index: 10;
        }

        .popup-card {
          background: white;
          border-radius: 30px;
          padding: 40px 30px;
          text-align: center;
          box-shadow: 0 15px 50px rgba(219, 39, 119, 0.2);
          animation: slideIn 0.6s ease-out;
          position: relative;
          border: 3px solid #ffb6d9;
        }

        .popup-card::before {
          content: '🎀';
          position: absolute;
          top: -15px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 30px;
        }

        .popup-card::after {
          content: '💕';
          position: absolute;
          bottom: -15px;
          right: 20px;
          font-size: 25px;
          animation: float 3s ease-in-out infinite;
        }

        .popup-text {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          color: #c2185b;
          margin-bottom: 30px;
          line-height: 1.5;
          font-weight: 600;
        }

        .who-button, .gift-button {
          background: linear-gradient(135deg, #ff69b4 0%, #ff1493 100%);
          color: white;
          border: none;
          padding: 12px 40px;
          border-radius: 50px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(255, 20, 147, 0.4);
          transition: all 0.3s ease;
          font-family: 'Poppins', sans-serif;
        }

        .who-button:hover, .gift-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(255, 20, 147, 0.5);
        }

        .who-button:active, .gift-button:active {
          transform: translateY(0);
        }

        .camera-section {
          animation: slideIn 0.6s ease-out;
          text-align: center;
        }

        .camera-feed-container {
          position: relative;
          width: 100%;
          max-width: 400px;
          margin: 0 auto 30px;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 15px 50px rgba(219, 39, 119, 0.2);
          border: 4px solid #ffb6d9;
          aspect-ratio: 9 / 16;
          background: #000;
        }

        video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .gift-section {
          animation: slideIn 0.6s ease-out;
          text-align: center;
        }

        .gift-label {
          font-family: 'Playfair Display', serif;
          font-size: 20px;
          color: #c2185b;
          margin-bottom: 20px;
          font-weight: 600;
        }

        .final-message {
          animation: slideIn 0.6s ease-out;
        }

        .message-card {
          background: white;
          border-radius: 30px;
          padding: 50px 30px;
          text-align: center;
          box-shadow: 0 15px 50px rgba(219, 39, 119, 0.2);
          position: relative;
          border: 3px solid #ffb6d9;
        }

        .message-card::before {
          content: '✨';
          position: absolute;
          top: -20px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 35px;
          animation: sparkle 2s ease-in-out infinite;
        }

        .message-text {
          font-family: 'Playfair Display', serif;
          font-size: 26px;
          color: #c2185b;
          line-height: 1.6;
          font-weight: 600;
          margin-bottom: 20px;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(5deg);
          }
        }

        @keyframes sparkle {
          0%, 100% {
            opacity: 0.5;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        .sticker {
          position: fixed;
          opacity: 0.6;
          pointer-events: none;
          z-index: 5;
        }

        .sticker-top-left {
          top: 20px;
          left: 20px;
          font-size: 40px;
          animation: float 4s ease-in-out infinite;
        }

        .sticker-top-right {
          top: 30px;
          right: 20px;
          font-size: 35px;
          animation: float 5s ease-in-out infinite 0.5s;
        }

        .sticker-bottom-left {
          bottom: 30px;
          left: 30px;
          font-size: 38px;
          animation: float 6s ease-in-out infinite 1s;
        }

        .sticker-bottom-right {
          bottom: 40px;
          right: 20px;
          font-size: 35px;
          animation: float 4.5s ease-in-out infinite 0.8s;
        }

        @media (max-width: 480px) {
          .popup-text {
            font-size: 20px;
          }

          .message-text {
            font-size: 22px;
          }

          .popup-card {
            padding: 30px 20px;
          }

          .message-card {
            padding: 40px 20px;
          }
        }
      `}</style>

      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet" />

      <div className="sticker sticker-top-left">💐</div>
      <div className="sticker sticker-top-right">🎀</div>
      <div className="sticker sticker-bottom-left">💕</div>
      <div className="sticker sticker-bottom-right">✨</div>

      <div className="container">
        {step === 'popup' && (
          <div className="popup-card">
            <p className="popup-text">You know who is more beautiful without anything and even with tanned skin?</p>
            <button className="who-button" onClick={handleAskWho}>Who?</button>
          </div>
        )}

        {step === 'camera' && (
          <div className="camera-section">
            <div className="camera-feed-container">
              <video ref={videoRef} playsInline autoPlay muted></video>
            </div>
          </div>
        )}

        {step === 'gift' && (
          <div className="gift-section">
            <p className="gift-label">I have noticed something</p>
            <button className="gift-button" onClick={handleShowMessage}>What something?</button>
          </div>
        )}

        {step === 'message' && (
          <div className="final-message">
            <div className="message-card">
              <p className="message-text">I noticed that you are the purest form of a raindrop.</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
