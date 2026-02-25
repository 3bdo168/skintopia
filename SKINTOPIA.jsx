import { useState, useEffect } from "react";

// ─── PRODUCT DATA ──────────────────────────────────────────────────────────────
const products = [
  {
    id: 1,
    name: "Velvet Rose Lip Gloss",
    description: "Hydrating formula with a mirror-shine finish",
    price: 28.0,
    emoji: "💋",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Petal Soft Foundation",
    description: "Breathable 24-hr wear, skin-perfecting coverage",
    price: 52.0,
    emoji: "✨",
    tag: "New",
  },
  {
    id: 3,
    name: "Midnight Blush Palette",
    description: "6 silky shades from nude to deep rose",
    price: 45.0,
    emoji: "🌸",
    tag: "Fan Fave",
  },
  {
    id: 4,
    name: "Golden Hour Highlighter",
    description: "Finely milled pearl pigments for radiant glow",
    price: 38.0,
    emoji: "🌟",
    tag: "Limited",
  },
  {
    id: 5,
    name: "Satin Brow Pencil",
    description: "Ultra-fine tip for natural, feathered brows",
    price: 22.0,
    emoji: "🖊️",
    tag: "",
  },
  {
    id: 6,
    name: "Dewy Skin Serum Primer",
    description: "Plumping hyaluronic base for all-day dewiness",
    price: 60.0,
    emoji: "💧",
    tag: "Luxury",
  },
  {
    id: 7,
    name: "Cherry Noir Mascara",
    description: "Lash-volumizing with deep burgundy tint",
    price: 32.0,
    emoji: "👁️",
    tag: "Trending",
  },
  {
    id: 8,
    name: "Rose Quartz Setting Spray",
    description: "Locks makeup for 16 hours with a veil of dew",
    price: 34.0,
    emoji: "🌹",
    tag: "Bestseller",
  },
];

// ─── STYLES ───────────────────────────────────────────────────────────────────
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --pink: #f8c8dc;
    --pink-light: #fdf0f6;
    --pink-mid: #f0a8c8;
    --burgundy: #7a1f3d;
    --burgundy-dark: #5a1530;
    --burgundy-light: #a83860;
    --cream: #fdf8f5;
    --white: #ffffff;
    --text-dark: #2c1018;
    --text-mid: #6b3d52;
    --text-soft: #b07490;
    --shadow-soft: 0 4px 24px rgba(122,31,61,0.08);
    --shadow-hover: 0 12px 40px rgba(122,31,61,0.18);
    --radius: 16px;
    --transition: all 0.35s cubic-bezier(0.4,0,0.2,1);
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    color: var(--text-dark);
    overflow-x: hidden;
  }

  h1,h2,h3,h4 { font-family: 'Cormorant Garamond', serif; }

  /* NAVBAR */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 5vw;
    height: 72px;
    background: rgba(253,240,246,0.88);
    backdrop-filter: blur(18px);
    border-bottom: 1px solid rgba(240,168,200,0.3);
    transition: var(--transition);
  }
  .navbar.scrolled {
    box-shadow: 0 2px 30px rgba(122,31,61,0.1);
    background: rgba(253,240,246,0.97);
  }
  .nav-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.75rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    color: var(--burgundy);
    text-decoration: none;
    display: flex; flex-direction: column; line-height: 1;
  }
  .nav-logo span {
    font-size: 0.5rem;
    font-family: 'DM Sans', sans-serif;
    font-weight: 300;
    letter-spacing: 0.3em;
    color: var(--text-soft);
    text-transform: uppercase;
    margin-top: 2px;
  }
  .nav-links {
    display: flex; align-items: center; gap: 2.5rem;
    list-style: none;
  }
  .nav-links a {
    text-decoration: none;
    font-size: 0.82rem;
    font-weight: 400;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--text-mid);
    transition: var(--transition);
    position: relative;
    padding-bottom: 2px;
  }
  .nav-links a::after {
    content: '';
    position: absolute; bottom: 0; left: 0;
    width: 0; height: 1px;
    background: var(--burgundy);
    transition: width 0.3s ease;
  }
  .nav-links a:hover { color: var(--burgundy); }
  .nav-links a:hover::after { width: 100%; }

  .cart-btn {
    position: relative;
    background: none; border: none; cursor: pointer;
    padding: 8px; border-radius: 50%;
    transition: var(--transition);
    color: var(--burgundy);
    font-size: 1.3rem;
  }
  .cart-btn:hover { background: rgba(248,200,220,0.5); transform: scale(1.05); }
  .cart-count {
    position: absolute; top: 2px; right: 2px;
    background: var(--burgundy);
    color: white;
    font-size: 0.6rem; font-weight: 500;
    width: 16px; height: 16px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-family: 'DM Sans', sans-serif;
  }
  .hamburger {
    display: none;
    flex-direction: column; gap: 5px;
    background: none; border: none; cursor: pointer; padding: 4px;
  }
  .hamburger span {
    display: block; width: 22px; height: 1.5px;
    background: var(--burgundy); transition: var(--transition);
  }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: flex; align-items: center;
    padding: 0 5vw;
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #fdf0f6 0%, #f8c8dc 45%, #f0a8c8 100%);
  }
  .hero::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at 70% 40%, rgba(248,200,220,0.6) 0%, transparent 60%),
                radial-gradient(ellipse at 20% 80%, rgba(122,31,61,0.06) 0%, transparent 50%);
  }
  .hero-orb {
    position: absolute; right: -5vw; top: 50%; transform: translateY(-50%);
    width: min(55vw, 700px); aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, rgba(255,255,255,0.9), rgba(240,168,200,0.5), rgba(122,31,61,0.12));
    box-shadow: inset -20px -20px 60px rgba(122,31,61,0.12), 0 0 80px rgba(248,200,220,0.5);
    animation: float 6s ease-in-out infinite;
  }
  .hero-orb-inner {
    position: absolute; top: 15%; left: 15%;
    width: 70%; height: 70%; border-radius: 50%;
    background: radial-gradient(circle at 40% 40%, rgba(255,255,255,0.95), rgba(253,240,246,0.7));
    display: flex; align-items: center; justify-content: center;
    font-size: clamp(4rem,8vw,9rem);
    filter: drop-shadow(0 10px 30px rgba(122,31,61,0.2));
  }
  @keyframes float {
    0%,100% { transform: translateY(-50%) rotate(0deg); }
    50% { transform: translateY(calc(-50% - 20px)) rotate(3deg); }
  }
  .hero-content {
    position: relative; z-index: 2;
    max-width: 560px;
  }
  .hero-badge {
    display: inline-block;
    font-size: 0.7rem; letter-spacing: 0.25em; text-transform: uppercase;
    color: var(--burgundy); font-family: 'DM Sans', sans-serif; font-weight: 500;
    padding: 6px 18px;
    border: 1px solid rgba(122,31,61,0.25);
    border-radius: 100px;
    margin-bottom: 1.5rem;
    background: rgba(255,255,255,0.5);
  }
  .hero h1 {
    font-size: clamp(3rem, 6vw, 5.5rem);
    font-weight: 300;
    line-height: 1.08;
    color: var(--burgundy-dark);
    letter-spacing: -0.01em;
    margin-bottom: 1.5rem;
  }
  .hero h1 em { font-style: italic; color: var(--burgundy-light); }
  .hero p {
    font-size: 1rem; line-height: 1.75;
    color: var(--text-mid);
    max-width: 400px;
    margin-bottom: 2.5rem;
    font-weight: 300;
  }
  .hero-cta {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 16px 40px;
    background: var(--burgundy);
    color: white;
    border: none; border-radius: 100px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem; font-weight: 400;
    letter-spacing: 0.12em; text-transform: uppercase;
    cursor: pointer;
    transition: var(--transition);
    box-shadow: 0 6px 30px rgba(122,31,61,0.3);
    text-decoration: none;
  }
  .hero-cta:hover {
    background: var(--burgundy-dark);
    transform: translateY(-2px);
    box-shadow: 0 12px 40px rgba(122,31,61,0.4);
  }
  .hero-cta svg { transition: transform 0.3s ease; }
  .hero-cta:hover svg { transform: translateX(4px); }
  .hero-stats {
    display: flex; gap: 3rem; margin-top: 3.5rem;
  }
  .hero-stat { display: flex; flex-direction: column; }
  .hero-stat strong {
    font-family: 'Cormorant Garamond', serif;
    font-size: 2rem; font-weight: 600;
    color: var(--burgundy);
  }
  .hero-stat span {
    font-size: 0.72rem; color: var(--text-soft);
    letter-spacing: 0.1em; text-transform: uppercase;
  }

  /* PRODUCTS */
  .products-section {
    padding: 100px 5vw;
    background: var(--white);
  }
  .section-header {
    text-align: center; margin-bottom: 60px;
  }
  .section-label {
    font-size: 0.7rem; letter-spacing: 0.3em; text-transform: uppercase;
    color: var(--text-soft); font-weight: 500;
    margin-bottom: 12px; display: block;
  }
  .section-header h2 {
    font-size: clamp(2.2rem, 4vw, 3.5rem);
    font-weight: 300; color: var(--burgundy-dark);
    letter-spacing: -0.01em;
  }
  .section-header h2 em { font-style: italic; color: var(--burgundy-light); }
  .section-divider {
    width: 60px; height: 1px;
    background: linear-gradient(to right, transparent, var(--burgundy), transparent);
    margin: 16px auto 0;
  }

  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 28px;
    max-width: 1280px; margin: 0 auto;
  }

  /* PRODUCT CARD */
  .product-card {
    background: var(--white);
    border-radius: var(--radius);
    border: 1px solid rgba(248,200,220,0.4);
    overflow: hidden;
    transition: var(--transition);
    box-shadow: var(--shadow-soft);
    display: flex; flex-direction: column;
    position: relative;
  }
  .product-card:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-hover);
    border-color: rgba(248,200,220,0.8);
  }
  .product-tag {
    position: absolute; top: 14px; left: 14px; z-index: 2;
    background: var(--burgundy);
    color: white;
    font-size: 0.6rem; letter-spacing: 0.15em; text-transform: uppercase;
    padding: 4px 10px; border-radius: 100px;
    font-family: 'DM Sans', sans-serif; font-weight: 500;
  }
  .product-img {
    background: linear-gradient(135deg, var(--pink-light), var(--pink));
    height: 200px;
    display: flex; align-items: center; justify-content: center;
    font-size: 4.5rem;
    transition: var(--transition);
    position: relative; overflow: hidden;
  }
  .product-img::after {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.5), transparent 60%);
  }
  .product-card:hover .product-img { transform: scale(1.03); }
  .product-body {
    padding: 20px 22px 22px;
    display: flex; flex-direction: column; gap: 6px;
    flex: 1;
  }
  .product-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.15rem; font-weight: 600;
    color: var(--text-dark); line-height: 1.3;
  }
  .product-desc {
    font-size: 0.8rem; color: var(--text-soft);
    line-height: 1.6; font-weight: 300;
    flex: 1;
  }
  .product-footer {
    display: flex; align-items: center; justify-content: space-between;
    margin-top: 14px;
  }
  .product-price {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.3rem; font-weight: 600;
    color: var(--burgundy);
  }
  .add-cart-btn {
    padding: 9px 18px;
    background: var(--pink-light);
    border: 1px solid rgba(248,200,220,0.8);
    border-radius: 100px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.72rem; font-weight: 500;
    letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--burgundy);
    cursor: pointer; transition: var(--transition);
  }
  .add-cart-btn:hover {
    background: var(--burgundy);
    color: white; border-color: var(--burgundy);
    transform: scale(1.03);
  }
  .add-cart-btn.added {
    background: var(--burgundy); color: white;
    border-color: var(--burgundy);
  }

  /* CART OVERLAY */
  .cart-overlay {
    position: fixed; inset: 0; z-index: 200;
    background: rgba(44,16,24,0.35);
    backdrop-filter: blur(4px);
    opacity: 0; pointer-events: none;
    transition: opacity 0.4s ease;
  }
  .cart-overlay.open { opacity: 1; pointer-events: all; }

  .cart-panel {
    position: fixed; top: 0; right: 0; bottom: 0; z-index: 201;
    width: min(420px, 95vw);
    background: var(--cream);
    box-shadow: -8px 0 60px rgba(122,31,61,0.2);
    transform: translateX(100%);
    transition: transform 0.45s cubic-bezier(0.4,0,0.2,1);
    display: flex; flex-direction: column;
  }
  .cart-panel.open { transform: translateX(0); }

  .cart-header {
    padding: 28px 28px 20px;
    border-bottom: 1px solid rgba(248,200,220,0.4);
    display: flex; align-items: center; justify-content: space-between;
  }
  .cart-header h3 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.6rem; font-weight: 400;
    color: var(--burgundy-dark);
  }
  .cart-close {
    background: none; border: none; cursor: pointer;
    width: 36px; height: 36px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: var(--text-mid); font-size: 1.1rem;
    transition: var(--transition);
  }
  .cart-close:hover { background: rgba(248,200,220,0.5); color: var(--burgundy); }

  .cart-items {
    flex: 1; overflow-y: auto; padding: 20px 28px;
    display: flex; flex-direction: column; gap: 16px;
  }
  .cart-items::-webkit-scrollbar { width: 3px; }
  .cart-items::-webkit-scrollbar-thumb { background: var(--pink-mid); border-radius: 10px; }

  .cart-empty {
    flex: 1; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 12px;
    color: var(--text-soft); text-align: center;
    padding: 40px 28px;
  }
  .cart-empty .empty-icon { font-size: 3.5rem; }
  .cart-empty p { font-size: 0.9rem; line-height: 1.6; }

  .cart-item {
    display: flex; gap: 14px; align-items: flex-start;
    padding: 16px;
    background: var(--white);
    border-radius: 12px;
    border: 1px solid rgba(248,200,220,0.35);
    animation: slideIn 0.3s ease;
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(20px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  .cart-item-img {
    width: 60px; height: 60px; border-radius: 10px;
    background: linear-gradient(135deg, var(--pink-light), var(--pink));
    display: flex; align-items: center; justify-content: center;
    font-size: 1.8rem; flex-shrink: 0;
  }
  .cart-item-info { flex: 1; min-width: 0; }
  .cart-item-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 0.95rem; font-weight: 600;
    color: var(--text-dark); line-height: 1.3;
    margin-bottom: 4px;
  }
  .cart-item-price {
    font-size: 0.85rem; color: var(--burgundy); font-weight: 500;
  }
  .cart-qty {
    display: flex; align-items: center; gap: 10px; margin-top: 8px;
  }
  .qty-btn {
    width: 24px; height: 24px; border-radius: 50%;
    border: 1px solid rgba(122,31,61,0.25);
    background: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.9rem; color: var(--burgundy);
    transition: var(--transition);
  }
  .qty-btn:hover { background: var(--burgundy); color: white; }
  .qty-num { font-size: 0.85rem; color: var(--text-dark); min-width: 16px; text-align: center; }
  .remove-btn {
    background: none; border: none; cursor: pointer;
    font-size: 0.75rem; color: var(--text-soft);
    padding: 4px;
    transition: var(--transition); flex-shrink: 0;
  }
  .remove-btn:hover { color: var(--burgundy); }

  .cart-footer {
    padding: 20px 28px 28px;
    border-top: 1px solid rgba(248,200,220,0.4);
  }
  .cart-total {
    display: flex; justify-content: space-between; align-items: center;
    margin-bottom: 18px;
  }
  .cart-total span {
    font-size: 0.8rem; letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--text-soft);
  }
  .cart-total strong {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.6rem; font-weight: 600;
    color: var(--burgundy-dark);
  }
  .checkout-btn {
    width: 100%;
    padding: 16px;
    background: var(--burgundy);
    color: white; border: none; border-radius: 100px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem; font-weight: 400;
    letter-spacing: 0.15em; text-transform: uppercase;
    cursor: pointer; transition: var(--transition);
    box-shadow: 0 6px 24px rgba(122,31,61,0.3);
  }
  .checkout-btn:hover {
    background: var(--burgundy-dark);
    transform: translateY(-1px);
    box-shadow: 0 10px 32px rgba(122,31,61,0.4);
  }

  /* ABOUT STRIP */
  .about-strip {
    padding: 80px 5vw;
    background: linear-gradient(135deg, var(--burgundy-dark) 0%, var(--burgundy) 100%);
    display: flex; align-items: center; justify-content: center;
    text-align: center;
    gap: 3rem;
    flex-wrap: wrap;
  }
  .about-strip h2 {
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 300; color: white;
    max-width: 600px; line-height: 1.3;
  }
  .about-strip h2 em { font-style: italic; color: var(--pink); }
  .about-strip p {
    font-size: 0.88rem; color: rgba(255,255,255,0.7);
    max-width: 360px; line-height: 1.8; font-weight: 300;
  }

  /* FEATURES */
  .features-section {
    padding: 80px 5vw;
    background: var(--pink-light);
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 40px; max-width: 1100px; margin: 0 auto;
  }
  .feature-card {
    text-align: center; padding: 24px;
  }
  .feature-icon { font-size: 2.2rem; margin-bottom: 14px; }
  .feature-card h4 {
    font-size: 1rem; color: var(--burgundy-dark);
    margin-bottom: 8px;
  }
  .feature-card p {
    font-size: 0.8rem; color: var(--text-soft);
    line-height: 1.7; font-weight: 300;
  }

  /* FOOTER */
  .footer {
    background: var(--text-dark);
    color: rgba(255,255,255,0.8);
    padding: 60px 5vw 30px;
  }
  .footer-top {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 40px; margin-bottom: 50px;
  }
  .footer-brand .logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.8rem; color: var(--pink);
    letter-spacing: 0.1em; display: block; margin-bottom: 8px;
  }
  .footer-brand .tagline {
    font-size: 0.7rem; letter-spacing: 0.2em; color: var(--text-soft);
    text-transform: uppercase;
  }
  .footer-brand p {
    font-size: 0.82rem; line-height: 1.8; margin-top: 16px;
    color: rgba(255,255,255,0.5); max-width: 260px; font-weight: 300;
  }
  .social-links {
    display: flex; gap: 12px; margin-top: 20px;
  }
  .social-links a {
    width: 38px; height: 38px; border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.12);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.9rem; text-decoration: none; color: rgba(255,255,255,0.5);
    transition: var(--transition);
  }
  .social-links a:hover {
    border-color: var(--pink); color: var(--pink);
    background: rgba(248,200,220,0.08);
  }
  .footer-col h5 {
    font-size: 0.7rem; letter-spacing: 0.2em; text-transform: uppercase;
    color: var(--pink); margin-bottom: 16px; font-family: 'DM Sans', sans-serif;
    font-weight: 500;
  }
  .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }
  .footer-col ul a {
    text-decoration: none; color: rgba(255,255,255,0.45);
    font-size: 0.82rem; font-weight: 300;
    transition: color 0.25s;
  }
  .footer-col ul a:hover { color: var(--pink); }
  .footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.07);
    padding-top: 24px;
    display: flex; justify-content: space-between; align-items: center;
    flex-wrap: wrap; gap: 12px;
  }
  .footer-bottom p {
    font-size: 0.75rem; color: rgba(255,255,255,0.25);
    font-weight: 300; letter-spacing: 0.05em;
  }

  /* RESPONSIVE */
  @media(max-width: 900px) {
    .footer-top { grid-template-columns: 1fr 1fr; }
    .footer-brand { grid-column: 1/-1; }
  }
  @media(max-width: 700px) {
    .nav-links { display: none; }
    .nav-links.mobile-open {
      display: flex; flex-direction: column; gap: 1rem;
      position: fixed; top: 72px; left: 0; right: 0;
      background: rgba(253,240,246,0.97);
      padding: 24px 5vw;
      border-bottom: 1px solid rgba(240,168,200,0.3);
      backdrop-filter: blur(18px);
    }
    .hamburger { display: flex; }
    .hero { padding-top: 100px; padding-bottom: 40px; min-height: auto; }
    .hero-orb { display: none; }
    .hero h1 { font-size: 2.6rem; }
    .hero-stats { gap: 1.5rem; }
    .products-grid { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 18px; }
    .footer-top { grid-template-columns: 1fr; }
    .footer-bottom { flex-direction: column; text-align: center; }
    .about-strip { text-align: left; }
    .features-section { grid-template-columns: 1fr 1fr; }
  }
  @media(max-width: 420px) {
    .products-grid { grid-template-columns: 1fr; }
    .features-section { grid-template-columns: 1fr; }
  }
`;

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function Navbar({ cartCount, onCartOpen, mobileOpen, setMobileOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <a href="#" className="nav-logo">
        SKINTOPIA<span>Beauty &amp; More</span>
      </a>
      <ul className={`nav-links${mobileOpen ? " mobile-open" : ""}`}>
        {["Home", "Shop", "About", "Contact"].map((l) => (
          <li key={l}><a href="#">{l}</a></li>
        ))}
      </ul>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <button className="cart-btn" onClick={onCartOpen} aria-label="Open cart">
          <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
        <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

function Hero({ onShopClick }) {
  return (
    <section className="hero" id="home">
      <div className="hero-orb">
        <div className="hero-orb-inner">🌸</div>
      </div>
      <div className="hero-content">
        <span className="hero-badge">✦ New Collection 2025</span>
        <h1>Where <em>Beauty</em><br />Meets <em>Ritual</em></h1>
        <p>Luxurious formulas crafted for the modern woman. Elevate your routine with science-backed skincare and bold, effortless makeup.</p>
        <button className="hero-cta" onClick={onShopClick}>
          Shop Now
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </button>
        <div className="hero-stats">
          <div className="hero-stat"><strong>50K+</strong><span>Happy Customers</span></div>
          <div className="hero-stat"><strong>100%</strong><span>Cruelty Free</span></div>
          <div className="hero-stat"><strong>8 yrs</strong><span>Of Excellence</span></div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd, inCart }) {
  const [adding, setAdding] = useState(false);
  const handleAdd = () => {
    onAdd(product);
    setAdding(true);
    setTimeout(() => setAdding(false), 1200);
  };
  return (
    <div className="product-card">
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <div className="product-img">
        <span>{product.emoji}</span>
      </div>
      <div className="product-body">
        <div className="product-name">{product.name}</div>
        <div className="product-desc">{product.description}</div>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button
            className={`add-cart-btn${adding ? " added" : ""}`}
            onClick={handleAdd}
          >
            {adding ? "✓ Added" : inCart ? "Add Again" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Products({ onAdd, cartItems }) {
  const cartIds = new Set(cartItems.map((i) => i.id));
  return (
    <section className="products-section" id="shop">
      <div className="section-header">
        <span className="section-label">Curated Collection</span>
        <h2>Our <em>Bestselling</em> Beauties</h2>
        <div className="section-divider" />
      </div>
      <div className="products-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} inCart={cartIds.has(p.id)} />
        ))}
      </div>
    </section>
  );
}

function Cart({ items, onClose, onRemove, onQtyChange, isOpen }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <>
      <div className={`cart-overlay${isOpen ? " open" : ""}`} onClick={onClose} />
      <aside className={`cart-panel${isOpen ? " open" : ""}`} aria-label="Shopping cart">
        <div className="cart-header">
          <h3>Your Bag ({items.reduce((s, i) => s + i.qty, 0)})</h3>
          <button className="cart-close" onClick={onClose} aria-label="Close cart">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        {items.length === 0 ? (
          <div className="cart-empty">
            <span className="empty-icon">🛍️</span>
            <p>Your bag is empty.<br />Discover our luxurious collection.</p>
          </div>
        ) : (
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-img">{item.emoji}</div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">${(item.price * item.qty).toFixed(2)}</div>
                  <div className="cart-qty">
                    <button className="qty-btn" onClick={() => onQtyChange(item.id, -1)}>−</button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn" onClick={() => onQtyChange(item.id, 1)}>+</button>
                  </div>
                </div>
                <button className="remove-btn" onClick={() => onRemove(item.id)} aria-label="Remove item">✕</button>
              </div>
            ))}
          </div>
        )}
        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <strong>${total.toFixed(2)}</strong>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        )}
      </aside>
    </>
  );
}

function AboutStrip() {
  return (
    <section className="about-strip" id="about">
      <h2>Crafted for the <em>Modern Ritual,</em><br />Designed for <em>Every Woman</em></h2>
      <p>At SKINTOPIA, we believe beauty is a form of self-expression. Every formula is ethically sourced, dermatologist-tested, and made to feel as good as it looks.</p>
    </section>
  );
}

function Features() {
  const items = [
    { icon: "🌿", title: "Clean Ingredients", desc: "No parabens, sulfates, or artificial dyes. Pure beauty, always." },
    { icon: "🐰", title: "Cruelty Free", desc: "All products are certified cruelty-free and vegan-friendly." },
    { icon: "♻️", title: "Eco Packaging", desc: "Sustainable materials that love the planet as much as you do." },
    { icon: "🔬", title: "Dermatologist Tested", desc: "Formulated with experts for all skin types and tones." },
  ];
  return (
    <div style={{ background: "var(--pink-light)", padding: "0 5vw" }}>
      <div className="features-section">
        {items.map((f) => (
          <div className="feature-card" key={f.title}>
            <div className="feature-icon">{f.icon}</div>
            <h4>{f.title}</h4>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="logo">SKINTOPIA</span>
          <span className="tagline">Beauty &amp; More</span>
          <p>Luxury beauty made accessible. Where elegance meets everyday rituals for the modern woman.</p>
          <div className="social-links">
            {["📷", "🎵", "🐦", "▶"].map((s, i) => (
              <a key={i} href="#" aria-label="Social link">{s}</a>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h5>Quick Links</h5>
          <ul>
            {["Home", "Shop", "About Us", "Blog", "Contact"].map((l) => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h5>Support</h5>
          <ul>
            {["FAQ", "Shipping Policy", "Returns", "Track Order", "Privacy Policy"].map((l) => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 SKINTOPIA. All rights reserved. Crafted with love ♥</p>
        <p>Luxury Beauty · Ethically Made · Globally Loved</p>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCartItems((prev) => prev.filter((i) => i.id !== id));

  const changeQty = (id, delta) => {
    setCartItems((prev) =>
      prev.map((i) => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    );
  };

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  const scrollToShop = () => {
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <style>{globalStyles}</style>
      <Navbar
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <main>
        <Hero onShopClick={scrollToShop} />
        <Features />
        <Products onAdd={addToCart} cartItems={cartItems} />
        <AboutStrip />
      </main>
      <Footer />
      <Cart
        items={cartItems}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onQtyChange={changeQty}
      />
    </>
  );
}
