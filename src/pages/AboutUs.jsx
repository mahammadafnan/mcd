import './AboutUs.css'

function AboutUs() {
  return (
    <div className="about-page">
      {/* <section className="about-hero">
        <h1>About Us</h1>
        <p>
          Bringing Mangalore&apos;s finest cashews, dry fruits, and nuts from
          trusted sources straight to your home.
        </p>
      </section> */}

      <section className="about-section">
        {/* <h2>What makes us <span style={{color:'#800020'}}>best of all?</span></h2> */}
        <p>
          At Mangalore Cashews &amp; Dry Fruits, our brand is built on{' '}
          <span style={{color:'#800020',fontSize:'23px'}}><strong>
            quality, trust, freshness, and a passion for bringing people the
            best nature has to offer
          </strong></span>
          . We believe that good food begins with good quality. That&apos;s why
          we bring together carefully sourced dry fruits, nuts, and specialities
          to deliver quality you can taste and trust.
        </p>
      </section>

      <section className="about-section storyrow">
        <div className='story-text'>
        <h2><span style={{ color: '#000000', fontSize: '38px' }}>Behind the</span>
        <span style={{ color: '#800020', fontSize: '38px' }}> Brand.</span></h2>
        {/* <h2><span style={{ color: '#7a696f', fontSize: '38px' }}>Our Story</span></h2> */}
        <p>
          Founded in <strong>2022</strong>, Mangalore Cashews &amp; Dry Fruits
          began with a simple vision: to make a wide variety of quality dry
          fruits and nuts easily accessible under one roof.
        </p>
        <p>
          We bring together an extensive selection of dry fruits, nuts, seeds
          and imported specialities, sourced from different parts of India and
          around the world. From everyday favourites to premium varieties, we aim
          to offer something for every taste and occasion.
        </p>
        <p>
          Over the years, we have continued to grow with a focus on quality,
          variety and customer satisfaction. With our physical stores and
          delivery services, we make it convenient for customers to explore our
          collection, shop their favourites and enjoy quality products at their
          doorstep.
        </p>
        <p>
          Whether you&apos;re shopping for everyday needs, gifting, celebrations
          or bulk purchases, we&apos;re committed to bringing you quality,
          choice and a reliable shopping experience.
        </p>
        </div>
      </section>
    </div>
  )
}

export default AboutUs