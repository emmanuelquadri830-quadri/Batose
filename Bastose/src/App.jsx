import { useRef } from 'react'

const comparisonCards = [
  {
    eyebrow: 'Card 01',
    title: 'Structured Routine',
    bactose: '7-day probiotic routine',
    lactase: 'Per-meal enzyme use',
  },
  {
    eyebrow: 'Card 02',
    title: 'Usage Style',
    bactose: 'Not taken with meals',
    lactase: 'Taken before dairy',
  },
  {
    eyebrow: 'Card 03',
    title: 'Supplement Type',
    bactose: 'Probiotic supplement',
    lactase: 'Enzyme supplement',
  },
]

function ProfileIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Zm0 2.2c-4.3 0-7.8 2.3-7.8 5.1a1.1 1.1 0 0 0 1.1 1.1h13.4a1.1 1.1 0 0 0 1.1-1.1c0-2.8-3.5-5.1-7.8-5.1Z" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.1 18.4a1.4 1.4 0 1 0 1.4 1.4 1.4 1.4 0 0 0-1.4-1.4Zm8.8 0a1.4 1.4 0 1 0 1.4 1.4 1.4 1.4 0 0 0-1.4-1.4ZM7.3 6h13.3a1 1 0 0 1 1 .9v.3L20.1 14a2.3 2.3 0 0 1-2.2 1.8H8.9A2.3 2.3 0 0 1 6.7 14L4.9 4.1H3.2a1.1 1.1 0 1 1 0-2.2h2.5a1.1 1.1 0 0 1 1.1.9Zm1.2 7.3a.3.3 0 0 0 .3.3h8.9a.3.3 0 0 0 .3-.3l1.2-5H7.1Z" />
    </svg>
  )
}

export default function App() {
  const ctaRef = useRef(null)
  const comparisonRef = useRef(null)

  const handleCtaMove = (e) => {
    const el = ctaRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
    el.style.setProperty('--mx', `${Math.max(-1, Math.min(1, dx)) * 7}px`)
    el.style.setProperty('--my', `${Math.max(-1, Math.min(1, dy)) * 7}px`)
  }

  const resetCta = () => {
    const el = ctaRef.current
    if (!el) return
    el.style.setProperty('--mx', '0px')
    el.style.setProperty('--my', '0px')
  }

  const handleMagneticMove = (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
    el.style.setProperty('--mx', `${Math.max(-1, Math.min(1, dx)) * 7}px`)
    el.style.setProperty('--my', `${Math.max(-1, Math.min(1, dy)) * 7}px`)
  }

  const resetMagnetic = (e) => {
    const el = e.currentTarget
    el.style.setProperty('--mx', '0px')
    el.style.setProperty('--my', '0px')
  }

  const handleComparisonMove = (e) => {
    const el = comparisonRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--px', `${Math.max(-0.5, Math.min(0.5, px)) * 24}px`)
    el.style.setProperty('--py', `${Math.max(-0.5, Math.min(0.5, py)) * 18}px`)
  }

  const resetComparison = () => {
    const el = comparisonRef.current
    if (!el) return
    el.style.setProperty('--px', '0px')
    el.style.setProperty('--py', '0px')
  }

  return (
    <main className="page">
      <div className="topBar" aria-label="Promo bar">
        <div className="topBarTrack" aria-hidden="true">
          <span>Free Shipping on All Orders - Use Code TRY20 for 20% OFF</span>
          <span>Free Shipping on All Orders - Use Code TRY20 for 20% OFF</span>
          <span>Free Shipping on All Orders - Use Code TRY20 for 20% OFF</span>
          <span>Free Shipping on All Orders - Use Code TRY20 for 20% OFF</span>
          <span>Free Shipping on All Orders - Use Code TRY20 for 20% OFF</span>
        </div>
      </div>

      <nav className="navbar" aria-label="Primary">
        <div className="logo">bactose.</div>

        <div className="navLinks" aria-label="Site links">
          <a className="active" href="#">
            BUY NOW
          </a>
          <a href="#">EDUCATION</a>
          <a href="#">ABOUT</a>
          <a href="#">THE DIGEST</a>
        </div>

        <div className="navActions" aria-label="Actions">
          <button type="button" className="iconBtn" aria-label="Profile">
            <ProfileIcon />
          </button>
          <button type="button" className="iconBtn" aria-label="Cart">
            <CartIcon />
          </button>
          <button
            ref={ctaRef}
            type="button"
            className="tryBtn"
            onMouseMove={handleCtaMove}
            onMouseLeave={resetCta}
          >
            Try Bactose
          </button>
        </div>
      </nav>

      <section className="productSection" aria-label="Product">
        <div className="leftSide">
          <div className="imageBox" aria-label="Product image">
            <img
              src="https://cdn.shopify.com/s/files/1/0038/0878/8544/files/Bactose_Hands_2_540x.png?v=1651617967"
              alt="Hands holding Bactose blister pack"
              loading="eager"
            />
          </div>

          <div className="thumbs" aria-label="Thumbnails">
            <div className="thumb activeThumb" />
            <div className="thumb" />
            <div className="thumb" />
            <div className="thumb" />
          </div>
        </div>

        <div className="rightSide">
          <div className="purchasePanel">
            <h1>
              Lactose Support <br />
              Probiotics
            </h1>

            <p className="subtext">A different approach to meal-by-meal enzyme pills</p>

            <div className="reviews" role="img" aria-label="5 out of 5 stars from 300+ customer reviews">
              <div className="stars">
                <span>{'\u2605'}</span>
                <span>{'\u2605'}</span>
                <span>{'\u2605'}</span>
                <span>{'\u2605'}</span>
                <span>{'\u2605'}</span>
              </div>
              <span className="reviewBadge">300+ Customer Reviews</span>
            </div>

            <div className="quantityBox" aria-label="Quantity selector">
              <div className="dot" aria-hidden="true" />
              <span className="quantityLabel">Quantity</span>

              <div className="quantityControls" role="group" aria-label="Quantity controls">
                <button type="button" aria-label="Decrease quantity">
                  -
                </button>
                <span aria-label="Quantity value">1</span>
                <button type="button" aria-label="Increase quantity">
                  +
                </button>
              </div>
            </div>

            <button
              className="subscribeBtn"
              type="button"
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
            >
              <span>Subscribe &amp; Save 25% - $29.99</span>
            </button>

            <p className="discount">Use code TRYIT20 for an extra 20% off your first subscription!</p>

            <button
              className="packBtn"
              type="button"
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnetic}
            >
              <span>Try A Pack - $39.99</span>
            </button>

            <div className="features" aria-label="Features">
              <div className="feature">
                <span aria-hidden="true">{'\u2197'}</span>
                <p>A DIFFERENT APPROACH TO DAIRY</p>
              </div>

              <div className="feature">
                <span aria-hidden="true">{'\u25CE'}</span>
                <p>DESIGNED AS A MONTHLY ROUTINE</p>
              </div>

              <div className="feature">
                <span aria-hidden="true">{'\u25CD'}</span>
                <p>NOT TAKEN WITH MEALS</p>
              </div>

              <div className="feature">
                <span aria-hidden="true">{'\u2726'}</span>
                <p>30-DAY MONEY BACK GUARANTEE</p>
              </div>
            </div>

            <p className="bottomText">14 Capsules | Take twice a day for 7 days | Use monthly</p>
          </div>
        </div>
      </section>

      <section
        ref={comparisonRef}
        className="comparisonSection"
        aria-labelledby="comparison-title"
        onMouseMove={handleComparisonMove}
        onMouseLeave={resetComparison}
      >
        <div className="comparisonGrid" aria-hidden="true" />
        <div className="comparisonGlow comparisonGlowOne" aria-hidden="true" />
        <div className="comparisonGlow comparisonGlowTwo" aria-hidden="true" />
        <div className="comparisonParticle particleOne" aria-hidden="true" />
        <div className="comparisonParticle particleTwo" aria-hidden="true" />
        <div className="comparisonParticle particleThree" aria-hidden="true" />

        <div className="comparisonInner">
          <div className="comparisonCopy">
            <p className="comparisonKicker">BACTOSE VS LACTASE</p>
            <h2 id="comparison-title">
              A calmer routine,
              <span>not another</span>
              <span>meal-by-meal habit.</span>
            </h2>
            <p className="comparisonText">
              Bactose is designed as a short probiotic routine, not a pill before every dairy moment.
              A simpler rhythm for people who want support to feel effortless.
            </p>
            <a className="comparisonLink" href="#">
              See how Bactose works <span aria-hidden="true">-&gt;</span>
            </a>
          </div>

          <div className="comparisonCards" aria-label="Bactose and lactase comparison">
            {comparisonCards.map((card) => (
              <article className="comparisonCard" key={card.title}>
                <div className="cardSheen" aria-hidden="true" />
                <div className="comparisonCardTop">
                  <span>{card.eyebrow}</span>
                  <h3>{card.title}</h3>
                </div>

                <div className="comparisonValues">
                  <div className="comparisonValue bactoseValue">
                    <span>Bactose</span>
                    <strong>{card.bactose}</strong>
                  </div>
                  <div className="comparisonDivider" aria-hidden="true" />
                  <div className="comparisonValue">
                    <span>Lactase</span>
                    <strong>{card.lactase}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
