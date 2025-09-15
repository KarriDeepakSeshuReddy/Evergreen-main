import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="landing" style={{ backgroundImage: "url('/img/landing-bg.jpg')", height: '100vh', textAlign: 'center', paddingTop: '200px', color: '#fff' }}>
      <h1>Evergreen</h1>
      <p>Bringing nature closer to your home with beautiful houseplants.</p>
      <Link to="/products">
        <button style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>Get Started</button>
<div className="landing" style={{ backgroundImage: "url('/img/landing-bg.jpg')" }}>
</div>
  
      </Link>
    </div>
  );
}
