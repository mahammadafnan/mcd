import './Footer.css'

const policyItems = [
  'Privacy Policy',
  'Terms of Use',
  'Sales Policy',
  'Legal',
  'Site Map',
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-left">
          <span className="footer-copy">
            Copyright © 2026 Mangalore Cashews &amp; Dry Fruits. All rights reserved.
          </span>

          <div className="footer-links">
            {policyItems.map((item, index) => (
              <span key={item} className="footer-item">
                <span className="footer-link">{item}</span>
                {index < policyItems.length - 1 && (
                  <span className="footer-divider">|</span>
                )}
              </span>
            ))}
          </div>
        </div>

        <span className="footer-country">India</span>
      </div>
    </footer>
  )
}

export default Footer
