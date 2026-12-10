"use client";

import { useMemo, useState } from "react";

const products = [
  { id: 1, name: "Essential Oversized", category: "Remeras", price: 28900, tag: "MÁS VENDIDO", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85", tone: "Remera negra" },
  { id: 2, name: "Core Baggy Denim", category: "Pantalones", price: 54900, tag: "NUEVO", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85", tone: "Denim clásico" },
  { id: 3, name: "Daily Heavy Tee", category: "Remeras", price: 31900, tag: "", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85", tone: "Fit relajado" },
  { id: 4, name: "Urban Relaxed", category: "Pantalones", price: 49900, tag: "", image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85", tone: "Estilo urbano" },
];

const money = (value: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(value);

export default function Home() {
  const [filter, setFilter] = useState("Todo");
  const [cart, setCart] = useState<number[]>([]);
  const visibleProducts = useMemo(
    () => filter === "Todo" ? products : products.filter((product) => product.category === filter),
    [filter]
  );

  return (
    <main>
      <div className="announcement">ENVÍOS A TODO EL PAÍS · PRECOMPRA DISPONIBLE</div>
      <header className="header">
        <a className="wordmark" href="#" aria-label="NOVREN inicio">NOVREN<span>®</span></a>
        <nav className="nav">
          <a href="#coleccion">Colección</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a className="cart-link" href="#coleccion">BOLSA <span>{cart.length.toString().padStart(2, "0")}</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> DROP 001 — NUEVA TEMPORADA</p>
          <h1>VESTÍ TU<br /><span>PROPIA</span> IDENTIDAD.</h1>
          <p className="hero-description">Prendas esenciales. Actitud propia.<br />Diseñado para moverte a tu manera.</p>
          <a className="primary-button" href="#coleccion">EXPLORAR COLECCIÓN <span>↗</span></a>
        </div>
        <div className="hero-art" role="img" aria-label="Editorial de moda urbana">
          <div className="hero-image" />
          <div className="hero-stamp">N / 001<br /><small>BUILT DIFFERENT</small></div>
          <p className="hero-caption">NO RULES. JUST YOUR WAY.</p>
        </div>
        <div className="hero-index">01 — 04</div>
      </section>

      <section className="ticker" aria-label="Identidad de marca">
        <span>OWN YOUR WAY</span><i>✳</i><span>MOVE DIFFERENT</span><i>✳</i><span>MADE FOR EVERYDAY</span><i>✳</i><span>OWN YOUR WAY</span>
      </section>

      <section className="collection section-wrap" id="coleccion">
        <div className="section-heading">
          <div><p className="eyebrow">SELECCIÓN NOVREN / 2026</p><h2>LA COLECCIÓN<span>.</span></h2></div>
          <p className="section-note">Básicos que hablan por vos.<br />Elegí tu próximo esencial.</p>
        </div>
        <div className="filters" role="group" aria-label="Filtrar productos">
          {["Todo", "Remeras", "Pantalones"].map((item) => (
            <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>
          ))}
          <span className="product-count">{visibleProducts.length} PRODUCTOS</span>
        </div>
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image-wrap">
                <img src={product.image} alt={product.tone} className="product-image" />
                {product.tag && <span className="product-tag">{product.tag}</span>}
                <button className="add-button" onClick={() => setCart((items) => [...items, product.id])} aria-label={`Agregar ${product.name} a la bolsa`}>+</button>
              </div>
              <div className="product-info"><div><h3>{product.name}</h3><p>{product.tone}</p></div><strong>{money(product.price)}</strong></div>
            </article>
          ))}
        </div>
        <p className="cart-feedback" aria-live="polite">{cart.length > 0 ? `Tenés ${cart.length} ${cart.length === 1 ? "producto" : "productos"} en tu bolsa. Escribinos para coordinar tu pedido.` : "PRENDAS SELECCIONADAS PARA TU DÍA A DÍA."}</p>
      </section>

      <section className="manifesto" id="nosotros">
        <div className="manifesto-mark">N.</div>
        <div><p className="eyebrow">MÁS QUE ROPA / NOVREN</p><h2>NO SE TRATA DE<br />SEGUIR. SE TRATA DE<br /><span>EXPRESAR.</span></h2></div>
        <p className="manifesto-text">Creamos prendas para quienes construyen su propio camino. Siluetas cómodas, diseños limpios y una identidad que no necesita permiso.</p>
      </section>

      <section className="preorder">
        <div><p className="eyebrow">COMPRÁ A TU MANERA</p><h2>ASEGURÁ TU<br />PRENDA.</h2></div>
        <div className="preorder-detail"><p>Reservá tu pedido con una seña del 50% y aboná el resto cuando esté listo para retirar. Simple, claro y sin vueltas.</p><a href="#contacto" className="text-link">CONSULTAR PRECOMPRA <span>↗</span></a></div>
      </section>

      <footer id="contacto">
        <div className="footer-top"><a className="wordmark footer-logo" href="#">NOVREN<span>®</span></a><p>OWN YOUR WAY.</p></div>
        <div className="footer-bottom"><span>© 2026 NOVREN. TODOS LOS DERECHOS RESERVADOS.</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><span>ARGENTINA</span></div>
      </footer>
    </main>
  );
}
