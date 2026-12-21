import React, { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  retreatType: string;
  location: string;
  message: string;
}

const initialForm: FormData = {
  name: '',
  email: '',
  phone: '',
  retreatType: 'Treehouse',
  location: '',
  message: '',
};

export function LeadForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Please fill in your name, email, and phone number.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <section className="lead-section" id="lead-form" aria-labelledby="lead-heading">
      <div className="wrap">
        <div className="lead-grid">
          <div className="lead-info">
            <span className="lead-kicker">Start Your Project</span>
            <h2 id="lead-heading">Tell us about your land &amp; vision.</h2>
            <p className="lead-sub">
              Whether you have a hillside plot in Himachal or are planning an eco-retreat
              elsewhere, our architects will get back to you within 24 hours with next steps.
            </p>
            <ul className="lead-perks">
              <li>Site feasibility &amp; local material assessment</li>
              <li>Seismic Zone V natural-building engineering</li>
              <li>End-to-end Design, PMC &amp; Construction</li>
            </ul>
          </div>

          <div className="lead-card">
            {submitted ? (
              <div className="lead-success" role="status">
                <div className="lead-success-badge">✓</div>
                <h3>Thank you, {form.name}!</h3>
                <p>
                  We&apos;ve received your inquiry for a <strong>{form.retreatType}</strong>
                  {form.location ? ` in ${form.location}` : ''}. Our team will reach out to{' '}
                  <strong>{form.email}</strong> shortly.
                </p>
                <button
                  type="button"
                  className="lead-btn"
                  onClick={() => {
                    setForm(initialForm);
                    setSubmitted(false);
                  }}
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="lead-form">
                <div className="lead-row">
                  <div className="lead-field">
                    <label htmlFor="lead-name">Full Name *</label>
                    <input
                      id="lead-name"
                      name="name"
                      type="text"
                      placeholder="e.g. Aarav Sharma"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="lead-field">
                    <label htmlFor="lead-phone">Phone / WhatsApp *</label>
                    <input
                      id="lead-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98000 00000"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="lead-row">
                  <div className="lead-field">
                    <label htmlFor="lead-email">Email Address *</label>
                    <input
                      id="lead-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="lead-field">
                    <label htmlFor="lead-type">Project Type</label>
                    <select
                      id="lead-type"
                      name="retreatType"
                      value={form.retreatType}
                      onChange={handleChange}
                    >
                      <option value="Treehouse">Treehouse</option>
                      <option value="Mud House">Mud / Rammed Earth House</option>
                      <option value="Stone & Kath-Kuni">Stone &amp; Kath-Kuni Home</option>
                      <option value="A-Frame Cabin">A-Frame Cabin</option>
                      <option value="Eco Resort / Retreat">Eco Resort / Retreat</option>
                      <option value="Farmhouse">Farmhouse</option>
                      <option value="Homestay / B&B">Homestay / B&amp;B</option>
                    </select>
                  </div>
                </div>

                <div className="lead-field">
                  <label htmlFor="lead-location">Plot Location (Optional)</label>
                  <input
                    id="lead-location"
                    name="location"
                    type="text"
                    placeholder="e.g. Bir, Kangra, Manali, Shimla..."
                    value={form.location}
                    onChange={handleChange}
                  />
                </div>

                <div className="lead-field">
                  <label htmlFor="lead-message">Project Details</label>
                  <textarea
                    id="lead-message"
                    name="message"
                    rows={3}
                    placeholder="Tell us about your land size, timeline, or ideas..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                {error && (
                  <p className="lead-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="lead-btn">
                  Request Consultation →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
