import { useState } from 'react';

export function Reservation() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;

    const formData = Object.fromEntries(new FormData(event.currentTarget).entries());
    // Future backend: POST formData to reservations API
    void formData;
    setSubmitted(true);
  };

  return (
    <section id="reservation">
      <div className="container">
        <div className="res-grid">
          <div className="fade-up">
            <p className="section-label" style={{ color: 'rgba(250,248,244,0.38)' }}>Reservation</p>
            <h2 className="res-title">Reserve a table.</h2>
            <p className="res-body">
              For groups of six or more, please call us directly. We confirm every booking by phone.
            </p>
            <a className="res-phone" href="tel:+359877840262">+359 87 784 0262</a>
          </div>

          <div className="fade-up stagger-2">
            {!submitted ? (
              <form id="reservation-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Name</label>
                    <input className="form-input" id="name" name="name" type="text" placeholder="Your name" required autoComplete="name" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone</label>
                    <input className="form-input" id="phone" name="phone" type="tel" placeholder="+359 ..." required autoComplete="tel" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="guests">Guests</label>
                    <select className="form-input" id="guests" name="guests" required defaultValue="2">
                      <option value="1">1 guest</option>
                      <option value="2">2 guests</option>
                      <option value="3">3 guests</option>
                      <option value="4">4 guests</option>
                      <option value="5">5 guests</option>
                      <option value="6">6 guests</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="date">Date</label>
                    <input className="form-input" id="date" name="date" type="date" required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="time">Time</label>
                  <input className="form-input" id="time" name="time" type="time" required />
                </div>
                <button type="submit" className="btn btn-submit">Reserve</button>
              </form>
            ) : (
              <div className="form-success visible">
                <p className="form-success-title">We&apos;ll be expecting you.</p>
                <p className="form-success-body">Your request has been received. We&apos;ll confirm by phone shortly.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
