import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      style={{
        backgroundColor: '#111',
        color: 'white',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
        padding: 20,
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 450,
          padding: 30,
          borderRadius: 8,
          backgroundColor: '#1a1a1a',
          boxShadow: '0 0 15px rgba(39, 228, 134, 0.5)',
          textAlign: 'center',
        }}
      >
        <h1 style={{ marginBottom: 25 }}>Contact Us</h1>

        {submitted ? (
          <p style={{ fontSize: 18, color: '#27e486' }}>
            Thank you for reaching out! We will get back to you shortly.
          </p>
        ) : (
          <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
            <label htmlFor="name" style={{ display: 'block', marginBottom: 6 }}>
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '10px',
                marginBottom: 20,
                borderRadius: 5,
                border: '1px solid #555',
                fontSize: 16,
                boxSizing: 'border-box',
                backgroundColor: '#222',
                color: 'white',
              }}
            />

            <label htmlFor="email" style={{ display: 'block', marginBottom: 6 }}>
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '10px',
                marginBottom: 20,
                borderRadius: 5,
                border: '1px solid #555',
                fontSize: 16,
                boxSizing: 'border-box',
                backgroundColor: '#222',
                color: 'white',
              }}
            />

            <label htmlFor="message" style={{ display: 'block', marginBottom: 6 }}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '10px',
                marginBottom: 25,
                borderRadius: 5,
                border: '1px solid #555',
                fontSize: 16,
                boxSizing: 'border-box',
                backgroundColor: '#222',
                color: 'white',
                resize: 'vertical',
              }}
            ></textarea>

            <button
              type="submit"
              style={{
                width: '100%',
                backgroundColor: '#27e486',
                border: 'none',
                padding: '12px',
                borderRadius: 6,
                cursor: 'pointer',
                color: '#111',
                fontWeight: 'bold',
                fontSize: 16,
                transition: 'background-color 0.3s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#1ecf70')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#27e486')}
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Contact;
