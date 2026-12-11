import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { products } from '../data/product'
import './Home.css'
import qualityImg from '../images/qualityproducts.png'
import guidedImg from '../images/guidedshopping.png'
import localImg from '../images/localdelivery.png'
import allIndiaImg from '../images/allindiadelivery.png'
import supportImg from '../images/onlinesupport.png'
import storeImg from '../images/visitstore.png'


const whyCards = [
  {
    title: 'Quality Products',
    desc: 'Carefully sourced dry fruits and nuts with quality you can trust.',
    image: qualityImg,
  },
  {
    title: 'Guided Shopping',
    desc: 'Get assistance in choosing the right products for your needs.',
    image: guidedImg,
  },
  {
    title: 'Local Delivery',
    desc: 'Convenient doorstep delivery across Bengaluru.',
    image: localImg,
  },
  {
    title: 'All-India Delivery',
    desc: 'Get your favourite dry fruits delivered anywhere across India.',
    image: allIndiaImg,
  },
  {
    title: 'Online Support',
    desc: "We're here to help with product enquiries and orders.",
    image: supportImg,
  },
  {
    title: 'Visit Our Stores',
    desc: 'Explore our products in person at our two Bengaluru stores.',
    image: storeImg,
  },
]


function Home() {
  const carouselRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const updateScrollButtons = () => {
    const el = carouselRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = 0
    }
    updateScrollButtons()
    window.addEventListener('resize', updateScrollButtons)
    return () => window.removeEventListener('resize', updateScrollButtons)
  }, [])

  const scrollLineup = (direction) => {
    const el = carouselRef.current
    if (!el) return
    const card = el.querySelector('.product-card')
    const step = card ? card.offsetWidth + 24 : 384
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <div className="home-page">
      <h1>
        <span style={{ color: '#800020' }}>Your One-Stop Destination for </span><span style={{ color: '#800020'  }}>Dry Fruits & Nuts.</span>
      </h1>
      <div className="lineup-header">
        <h1>
          <span style={{ color: '#800020' }}>Explore </span><span style={{ color: '#7a696f' }}>the line-up.</span>
        </h1>

        <div className="lineup-arrows">
          <button
            className="arrow-btn"
            onClick={() => scrollLineup(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous products"
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>
          <button
            className="arrow-btn"
            onClick={() => scrollLineup(1)}
            disabled={!canScrollRight}
            aria-label="Next products"
          >
            <ChevronRight size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="products-grid" ref={carouselRef} onScroll={updateScrollButtons}>
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <Link to={`/product/${product.id}`} className="product-link">
              <h3>{product.name}</h3>

              <div className="product-img-box">
                <img src={product.image} alt={product.name} />
              </div>

              <p className="short-desc">{product.shortDesc}</p>

              {/* <div className="product-hover-info">
                <ul>
                  {product.benefits.slice(0, 2).map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul> */}
                <span className="read-more">Enquire/Contact to get more details or to buy.</span>
              {/* </div> */}
            </Link>

            <div className="card-footer">
              <a
                className="enquire-btn"
                href={`https://wa.me/916361380193?text=${encodeURIComponent(
                  `Hi, I would like to enquire about ${product.name}, please share more details.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire
              </a>
            </div>
          </div>
        ))}
        </div>
              <section className="why-section">
        <h2>
          <span style={{ color: '#800020' }}>Only with us.</span>
          <span style={{ color: '#7a696f' }}> The total package.</span>
        </h2>

        <div className="marquee-wrapper">
          <div className="marquee-track">
            {[...whyCards, ...whyCards].map((card, index) => (
              <div className="why-card" key={index}>
                <img className="why-bg" src={card.image} alt={card.title} />
                <div className="why-overlay" />
                <div className="why-content">
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home