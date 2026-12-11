import { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { Send } from 'lucide-react'
import phoneIcon from '../images/contact_phone.png'
import whatsappIcon from '../images/contact_whatsapp.png'
import emailIcon from '../images/contact_email.png'
import locationIcon from '../images/contact_location.png'
import './ContactUs.css'

function ContactUs() {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [feedback, setFeedback] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (honeypot) return
    if (!feedback.trim() || sending) return

    setSending(true)
    setError('')
    setSubmitted(false)

    try {
      const response = await axios.post(
        'https://formsubmit.co/ajax/mahammadafnan04@gmail.com',
        {
          _subject: 'New Customer Feedback - Mangalore Cashews & Dry Fruits',
          _captcha: 'false',
          _honey: honeypot,
          name: name.trim().slice(0, 80) || 'Anonymous',
          contact: contact.trim().slice(0, 120) || 'Not provided',
          message: feedback.trim().slice(0, 1500),
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
        }
      )

      if (response.data?.success === 'false' || response.data?.success === false) {
        setError(response.data?.message || 'Could not send right now. Please try again.')
        return
      }

      setSubmitted(true)
      setName('')
      setContact('')
      setFeedback('')
    } catch (err) {
      console.error('Feedback send error:', err)
      const serverMsg = err.response?.data?.message || err.message
      setError(`Could not send (${serverMsg}). Please check your internet or try again.`)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <h1>
          <span style={{ color: '#800020' }}>We&apos;re Here </span>
          <span style={{ color: '#7a696f' }}>to Help.</span>
        </h1>
        <p>
          Looking for a product, need order assistance, or have a question?
          We&apos;re here to help.
        </p>
      </section>

      <div className="contact-grid">
        <div className="contact-card">
          <h2><span style={{ color: '#800020' }}>Reach us at.</span></h2>

          <div className="contact-list">
            <div className="contact-item">
              <div className="contact-icon">
                <img src={phoneIcon} alt="Phone" />
              </div>
              <div>
                <h3>Phone</h3>
                <p>
                  <a href="tel:+917337861338">+91 73378 61338</a>
                </p>
                <p>
                  <a href="tel:+919483292117">+91 94832 92117</a>
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <img src={whatsappIcon} alt="WhatsApp" />
              </div>
              <div>
                <h3>WhatsApp</h3>
                <p>
                  <a
                    href="https://wa.me/916361380193"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +91 63613 80193 — Chat with us on WhatsApp
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <img src={emailIcon} alt="Email" />
              </div>
              <div>
                <h3>Email</h3>
                <p>
                  <a href="mailto:mangalorecashews@gmail.com">
                    mangalorecashews@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <img src={locationIcon} alt="Visit Our Stores" />
              </div>
              <div>
                <h3>Visit Our Stores</h3>
                <p>
                  <Link to="/locations" className="locations-link">
                    Explore our two Bengaluru stores →
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-card">
          <h2><span style={{ color: '#800020' }}>We&apos;d Love Your Feedback.</span></h2>
          <p className="feedback-subtitle">
            Share your thoughts, suggestions, or experience with us.
          </p>

          <form onSubmit={handleSubmit} className="feedback-form">
            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ display: 'none' }}
            />

            <input
              type="text"
              placeholder="Your Name (optional)"
              maxLength={80}
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setSubmitted(false)
              }}
            />

            <input
              type="text"
              placeholder="Phone Number or Email (optional)"
              maxLength={120}
              value={contact}
              onChange={(e) => {
                setContact(e.target.value)
                setSubmitted(false)
              }}
            />

            <textarea
              rows="5"
              placeholder="Write your feedback here..."
              minLength={3}
              maxLength={1500}
              value={feedback}
              onChange={(e) => {
                setFeedback(e.target.value)
                setSubmitted(false)
              }}
              required
            />

            <div className="form-actions">
              <button type="submit" className="send-btn" disabled={sending}>
                <Send size={16} />
                {sending ? 'Sending...' : 'Send Feedback'}
              </button>
            </div>

            {submitted && (
              <p className="feedback-success">
                Thank you for your feedback! It has been sent to our team.
              </p>
            )}

            {error && <p className="feedback-error">{error}</p>}
          </form>
        </div>
      </div>
    </div>
  )
}

export default ContactUs
