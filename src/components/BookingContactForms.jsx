import { useState } from 'react';
import { AlertCircle, Calendar, CheckCircle, Loader2, MapPin, Users } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import './BookingContactForms.css';

const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '20c335b0-04d4-4f7f-9ccc-bf55b8edf9f1';
const WHATSAPP_NUMBER = '919565166899';

const INITIAL_BOOKING = {
  fullName: '',
  email: '',
  phone: '',
  eventDate: '',
  eventLocation: '',
  guests: '',
  eventType: '',
  packageType: '',
  message: '',
  botcheck: ''
};

const INITIAL_CONTACT = {
  name: '',
  email: '',
  phone: '',
  message: '',
  botcheck: ''
};

const buildWhatsAppUrl = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const formatBookingWhatsApp = (data) =>
  [
    'Hello Yadav Caterers! New Event Booking Request:',
    '',
    `Name: ${data.fullName}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Event Date: ${data.eventDate}`,
    `Location: ${data.eventLocation}`,
    `Guests: ${data.guests}`,
    `Event Type: ${data.eventType}`,
    `Package: ${data.packageType || 'Not specified'}`,
    data.message ? `Message: ${data.message}` : null
  ]
    .filter(Boolean)
    .join('\n');

const formatContactWhatsApp = (data) =>
  [
    'Hello Yadav Caterers! New Inquiry:',
    '',
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Message: ${data.message}`
  ].join('\n');

async function submitToWeb3Forms(payload) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      ...payload
    })
  });

  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not send form right now.');
  }
  return result;
}

export function BookingForm() {
  const [formData, setFormData] = useState(INITIAL_BOOKING);
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.botcheck) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      await submitToWeb3Forms({
        from_name: 'Yadav Caterers Website',
        subject: `New Event Booking — ${formData.fullName} (${formData.eventType || 'Event'} on ${formData.eventDate})`,
        replyto: formData.email,
        'Full Name': formData.fullName,
        'Email Address': formData.email,
        'Phone Number': formData.phone,
        'Event Date': formData.eventDate,
        'Event Location': formData.eventLocation,
        'Number of Guests': formData.guests,
        'Event Type': formData.eventType,
        'Selected Package': formData.packageType || 'Not specified',
        'Additional Message': formData.message || 'None'
      });

      setLastSubmitted(formData);
      setStatus('success');
      setFormData(INITIAL_BOOKING);
    } catch (err) {
      setErrorMessage(
        err?.message || 'Could not reach the email server. Please send your booking directly on WhatsApp below.'
      );
      setStatus('error');
    }
  };

  if (status === 'success' && lastSubmitted) {
    return (
      <div className="bc-status-card" role="status">
        <CheckCircle size={48} className="bc-status-icon" />
        <h3 className="bc-status-title">Booking Request Sent!</h3>
        <p className="bc-status-text">
          Thank you, <strong>{lastSubmitted.fullName}</strong>! Your booking details have been sent to our email. For faster confirmation, you can also send them directly on WhatsApp below.
        </p>
        <div className="bc-status-actions">
          <a
            href={buildWhatsAppUrl(formatBookingWhatsApp(lastSubmitted))}
            target="_blank"
            rel="noopener noreferrer"
            className="bc-wa-btn"
          >
            <WhatsAppIcon size={18} />
            Send Details on WhatsApp
          </a>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setStatus('idle');
              setLastSubmitted(null);
            }}
          >
            New Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <input
        type="text"
        name="botcheck"
        value={formData.botcheck}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        className="bc-hp"
        aria-hidden="true"
      />

      <div className="bc-field">
        <label className="bc-label" htmlFor="booking-name">Full Name *</label>
        <input
          id="booking-name"
          name="fullName"
          type="text"
          required
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Enter your full name"
          className="bc-input"
        />
      </div>

      <div className="bc-field">
        <label className="bc-label" htmlFor="booking-email">Email Address *</label>
        <input
          id="booking-email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="your.email@example.com"
          className="bc-input"
        />
      </div>

      <div className="bc-field">
        <label className="bc-label" htmlFor="booking-phone">Phone Number *</label>
        <input
          id="booking-phone"
          name="phone"
          type="tel"
          required
          value={formData.phone}
          onChange={handleChange}
          placeholder="+91 98765 43210"
          className="bc-input"
        />
      </div>

      <div className="bc-field">
        <label className="bc-label" htmlFor="booking-date">
          <Calendar size={16} /> Event Date *
        </label>
        <input
          id="booking-date"
          name="eventDate"
          type="date"
          required
          value={formData.eventDate}
          onChange={handleChange}
          className="bc-input"
        />
      </div>

      <div className="form-full bc-field">
        <label className="bc-label" htmlFor="booking-location">
          <MapPin size={16} /> Event Location *
        </label>
        <input
          id="booking-location"
          name="eventLocation"
          type="text"
          required
          value={formData.eventLocation}
          onChange={handleChange}
          placeholder="Enter event venue address"
          className="bc-input"
        />
      </div>

      <div className="bc-field">
        <label className="bc-label" htmlFor="booking-guests">
          <Users size={16} /> Number of Guests *
        </label>
        <input
          id="booking-guests"
          name="guests"
          type="number"
          min="10"
          required
          value={formData.guests}
          onChange={handleChange}
          placeholder="e.g., 100"
          className="bc-input"
        />
      </div>

      <div className="bc-field">
        <label className="bc-label" htmlFor="booking-type">Event Type *</label>
        <select
          id="booking-type"
          name="eventType"
          required
          value={formData.eventType}
          onChange={handleChange}
          className="bc-input"
        >
          <option value="">Select event type</option>
          <option value="Wedding">Wedding</option>
          <option value="Corporate">Corporate</option>
          <option value="Birthday">Birthday</option>
          <option value="Engagement / Reception">Engagement / Reception</option>
          <option value="Puja / Festival">Puja / Festival</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="form-full bc-field">
        <label className="bc-label" htmlFor="booking-package">Select Package</label>
        <select
          id="booking-package"
          name="packageType"
          value={formData.packageType}
          onChange={handleChange}
          className="bc-input"
        >
          <option value="">Choose a package (optional)</option>
          <option value="Standard Veg (₹800/plate)">Standard Veg (₹800/plate)</option>
          <option value="Premium Veg (₹1200/plate)">Premium Veg (₹1200/plate)</option>
          <option value="Pro Veg (₹1500/plate)">Pro Veg (₹1500/plate)</option>
          <option value="Royal Awadhi Veg (₹2000/plate)">Royal Awadhi Veg (₹2000/plate)</option>
          <option value="Other / Custom Package">Other</option>
        </select>
      </div>

      <div className="form-full bc-field">
        <label className="bc-label" htmlFor="booking-message">Additional Message</label>
        <textarea
          id="booking-message"
          name="message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          placeholder="Any special requirements or preferences..."
          className="bc-input bc-textarea"
        ></textarea>
      </div>

      {status === 'error' && (
        <div className="form-full bc-error-box" role="alert">
          <div className="bc-error-head">
            <AlertCircle size={18} />
            <span>{errorMessage}</span>
          </div>
          <a
            href={buildWhatsAppUrl(formatBookingWhatsApp(formData))}
            target="_blank"
            rel="noopener noreferrer"
            className="bc-wa-btn"
          >
            <WhatsAppIcon size={18} />
            Send Booking on WhatsApp
          </a>
        </div>
      )}

      <div className="form-full" style={{ marginTop: '0.5rem' }}>
        <button
          type="submit"
          className="btn-primary bc-submit-btn"
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? (
            <>
              <Loader2 size={18} className="bc-spin" /> Sending Booking Request...
            </>
          ) : (
            'Submit Booking Request'
          )}
        </button>
        <p className="bc-helper-note">
          Submitting saves your booking details to our email and gives you an instant option to chat on WhatsApp.
        </p>
      </div>
    </form>
  );
}

export function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_CONTACT);
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.botcheck) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      await submitToWeb3Forms({
        from_name: 'Yadav Caterers Website',
        subject: `New Contact Inquiry — ${formData.name}`,
        replyto: formData.email,
        'Name': formData.name,
        'Email Address': formData.email,
        'Phone Number': formData.phone,
        'Message': formData.message
      });

      setLastSubmitted(formData);
      setStatus('success');
      setFormData(INITIAL_CONTACT);
    } catch (err) {
      setErrorMessage(
        err?.message || 'Could not send your message right now. Please contact us directly on WhatsApp below.'
      );
      setStatus('error');
    }
  };

  if (status === 'success' && lastSubmitted) {
    return (
      <div className="bc-status-card" role="status">
        <CheckCircle size={44} className="bc-status-icon" />
        <h3 className="bc-status-title">Message Sent!</h3>
        <p className="bc-status-text">
          Thank you, <strong>{lastSubmitted.name}</strong>! Your message has been sent to our email. For a quick reply, feel free to chat with us on WhatsApp below.
        </p>
        <div className="bc-status-actions">
          <a
            href={buildWhatsAppUrl(formatContactWhatsApp(lastSubmitted))}
            target="_blank"
            rel="noopener noreferrer"
            className="bc-wa-btn"
          >
            <WhatsAppIcon size={18} />
            Chat on WhatsApp
          </a>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setStatus('idle');
              setLastSubmitted(null);
            }}
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }} onSubmit={handleSubmit}>
      <input
        type="text"
        name="botcheck"
        value={formData.botcheck}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        className="bc-hp"
        aria-hidden="true"
      />

      <div className="bc-field">
        <label className="bc-label" htmlFor="contact-name">Your Name *</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          className="bc-input"
        />
      </div>

      <div className="bc-field">
        <label className="bc-label" htmlFor="contact-email">Email Address *</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          placeholder="your.email@example.com"
          className="bc-input"
        />
      </div>

      <div className="bc-field">
        <label className="bc-label" htmlFor="contact-phone">Phone Number *</label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          required
          value={formData.phone}
          onChange={handleChange}
          placeholder="+91 98765 43210"
          className="bc-input"
        />
      </div>

      <div className="bc-field">
        <label className="bc-label" htmlFor="contact-message">Your Message *</label>
        <textarea
          id="contact-message"
          name="message"
          rows="4"
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your event or inquiry..."
          className="bc-input bc-textarea"
        ></textarea>
      </div>

      {status === 'error' && (
        <div className="bc-error-box" role="alert">
          <div className="bc-error-head">
            <AlertCircle size={18} />
            <span>{errorMessage}</span>
          </div>
          <a
            href={buildWhatsAppUrl(formatContactWhatsApp(formData))}
            target="_blank"
            rel="noopener noreferrer"
            className="bc-wa-btn"
          >
            <WhatsAppIcon size={18} />
            Send on WhatsApp
          </a>
        </div>
      )}

      <button
        type="submit"
        className="btn-primary bc-submit-btn"
        style={{ marginTop: '0.5rem' }}
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? (
          <>
            <Loader2 size={18} className="bc-spin" /> Sending Message...
          </>
        ) : (
          'Send Message'
        )}
      </button>
    </form>
  );
}
