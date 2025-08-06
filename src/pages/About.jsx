import React from 'react';

const About = () => {
  return (
    <div
      style={{
        backgroundColor: '#121212',
        color: '#e0e0e0',
        minHeight: '100vh',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: '50px 20px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
      }}
    >
      <div
        style={{
          maxWidth: 800,
          width: '100%',
          // removed boxShadow & padding here, will add inside blocks
        }}
      >
        <h1
          style={{
            fontSize: '2.5rem',
            marginBottom: '1.5rem',
            color: '#1ee68c',
            textAlign: 'center',
          }}
        >
          About ev-olution
        </h1>

        {/* Cards Container */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
          {/* Intro Card */}
          <section
            style={{
              backgroundColor: '#1e1e1e',
              padding: 30,
              borderRadius: 12,
              boxShadow: '0 6px 20px rgba(0, 230, 140, 0.2)',
              fontSize: '1.1rem',
              lineHeight: 1.6,
            }}
          >
            Ev-olution is committed to revolutionizing transportation through state-of-the-art electric vehicles that blend sustainability with performance, design, and accessibility.
          </section>

          {/* Vision Card */}
          <section
            style={{
              backgroundColor: '#1e1e1e',
              padding: 30,
              borderRadius: 12,
              boxShadow: '0 6px 20px rgba(0, 230, 140, 0.2)',
            }}
          >
            <h2
              style={{
                fontSize: '1.6rem',
                marginBottom: '1rem',
                color: '#27d188',
              }}
            >
              Our Vision
            </h2>
            <p>
              To lead the global transition to sustainable mobility, harnessing innovation that powers a cleaner, greener future for all.
            </p>
          </section>

          {/* Team Card */}
          <section
            style={{
              backgroundColor: '#1e1e1e',
              padding: 30,
              borderRadius: 12,
              boxShadow: '0 6px 20px rgba(0, 230, 140, 0.2)',
            }}
          >
            <h2
              style={{
                fontSize: '1.6rem',
                marginBottom: '1rem',
                color: '#27d188',
              }}
            >
              Meet the Team
            </h2>
            <ul style={{ paddingLeft: 20, fontSize: '1rem', listStyleType: 'disc' }}>
              <li>John Doe – CEO & Visionary</li>
              <li>Jane Smith – Chief Engineer</li>
              <li>Emily Johnson – Lead Designer</li>
              <li>Michael Lee – Sustainability Officer</li>
            </ul>
          </section>

          {/* Sustainability Card */}
          <section
            style={{
              backgroundColor: '#1e1e1e',
              padding: 30,
              borderRadius: 12,
              boxShadow: '0 6px 20px rgba(0, 230, 140, 0.2)',
              marginBottom: 30,
            }}
          >
            <h2
              style={{
                fontSize: '1.6rem',
                marginBottom: '1rem',
                color: '#27d188',
              }}
            >
              Sustainability Commitment
            </h2>
            <p>
              We prioritize renewable materials, energy efficiency, and ethical manufacturing to ensure our impact on the planet is positive and lasting.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
