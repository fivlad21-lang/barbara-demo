export function Location() {
  return (
    <section id="location">
      <div className="container">
        <p className="section-label fade-up">Location</p>
        <h2 className="section-title fade-up stagger-1">Five minutes from the sea.</h2>
        <div className="loc-grid">
          <div className="map-wrap fade-up stagger-2">
            <iframe
              title="Barbara on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2932.4!2d27.5295!3d42.5316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40a66b779f9a7b3d%3A0x123456!2sSarafovo%2C+Burgas!5e0!3m2!1sen!2sbg!4v1700000000000!5m2!1sen!2sbg"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="loc-info fade-up stagger-3">
            <div>
              <p className="loc-label">Address</p>
              <p className="loc-text">ul. Albatros 8<br />Sarafovo, 8016 Burgas</p>
            </div>
            <div>
              <p className="loc-label">Hours</p>
              <p className="loc-text">Daily · 08:00 – 22:00</p>
            </div>
            <div>
              <p className="loc-label">Phone</p>
              <p className="loc-text"><a href="tel:+359877840262">+359 87 784 0262</a></p>
            </div>
            <a
              href="https://maps.google.com/?q=ulitsa+Albatros+8+Sarafovo+Burgas"
              className="btn btn-directions"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
