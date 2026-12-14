import { html, useState } from '../utils/html.js';
import { RESTAURANT_INFO } from '../data/restaurantData.js';
import { ClockIcon, InfoIcon, WhatsAppIcon } from './Icons.js';

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '7:30 PM',
  guests: '2',
  notes: '',
};

export function Reservation() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [previewRequest, setPreviewRequest] = useState(null);

  const minDate = getTodayDateString();

  const validate = (values) => {
    const nextErrors = {};

    const trimmedName = values.name.trim();
    if (!trimmedName) {
      nextErrors.name = 'Please enter your full name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    const trimmedEmail = values.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address (e.g., guest@example.com).';
    }

    const trimmedPhone = values.phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (!trimmedPhone) {
      nextErrors.phone = 'Please enter a contact phone number.';
    } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (7–15 digits).';
    }

    if (!values.date) {
      nextErrors.date = 'Please select a preferred dining date.';
    } else if (values.date < minDate) {
      nextErrors.date = 'Please choose today or a future date.';
    } else {
      const selectedDay = new Date(`${values.date}T12:00:00`).getDay();
      if (selectedDay === 1) {
        nextErrors.date = 'We are closed on Mondays. Please select Tuesday through Sunday.';
      }
    }

    if (!values.time) {
      nextErrors.time = 'Please choose a seating time.';
    }

    const guestCount = Number(values.guests);
    if (!values.guests || Number.isNaN(guestCount) || guestCount < 1 || guestCount > 12) {
      nextErrors.guests = 'Online requests support 1 to 12 guests.';
    }

    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const updated = { ...form, [field]: event.target.value };
    setForm(updated);
    if (submitAttempted) {
      setErrors(validate(updated));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitAttempted(true);
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setPreviewRequest({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        notes: form.notes.trim(),
      });
    }
  };

  const handleEdit = () => {
    setPreviewRequest(null);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitAttempted(false);
    setPreviewRequest(null);
  };

  const whatsappPreviewUrl = previewRequest
    ? `https://wa.me/15550192834?text=${encodeURIComponent(
        `Hello The Royal Feast (Demo Inquiry),\nName: ${previewRequest.name}\nDate: ${previewRequest.date}\nTime: ${previewRequest.time}\nGuests: ${previewRequest.guests}\nPhone: ${previewRequest.phone}${
          previewRequest.notes ? `\nNotes: ${previewRequest.notes}` : ''
        }`
      )}`
    : RESTAURANT_INFO.whatsappHref;

  const errorCount = Object.keys(errors).length;

  return html`
    <section id="reservations" className="section" aria-labelledby="reservations-heading">
      <div className="container">
        <header className="section-header section-header--center reveal">
          <span className="eyebrow">Table Reservations</span>
          <h2 id="reservations-heading" className="section-title">Reserve Your Evening</h2>
          <p className="section-subtitle">
            Request an intimate table in our main dining room or velvet lounge. Please note that
            this portfolio demonstration validates your inquiry without connecting to a live booking
            server.
          </p>
        </header>

        <div className="reservation-layout">
          <aside className="reservation-info reveal" aria-label="Reservation policies">
            <h3 className="reservation-info__title">Dining Notes & Service</h3>
            <p className="reservation-info__lead">
              Dinner service is hosted Tuesday through Sunday. For parties exceeding twelve guests,
              our private dining salon is arranged directly with our concierge team.
            </p>

            <div className="reservation-notes">
              <div className="reservation-note">
                <span className="reservation-note__icon">
                  <${ClockIcon} />
                </span>
                <div>
                  <strong>Seating Window:</strong> Tables are held for 15 minutes past the
                  requested reservation time.
                </div>
              </div>

              <div className="reservation-note">
                <span className="reservation-note__icon">
                  <${InfoIcon} />
                </span>
                <div>
                  <strong>Dietary Accommodations:</strong> Gluten-free, vegetarian, and allergy
                  adaptations are prepared with advance notice.
                </div>
              </div>

              <div className="reservation-note">
                <span className="reservation-note__icon">
                  <${InfoIcon} />
                </span>
                <div>
                  <strong>Closed Mondays:</strong> Our kitchen rests on Mondays to prepare stocks,
                  ferments, and seasonal dry-aging.
                </div>
              </div>
            </div>

            <div className="demo-callout" role="note">
              <strong>Demo Notice:</strong> No live reservation backend is connected. Submitting the
              form checks your details and generates a local request summary rather than confirming a
              real table.
            </div>
          </aside>

          <div className="reservation-form-card reveal">
            ${previewRequest
              ? html`
                  <div className="preview-card" role="status" aria-live="polite">
                    <span className="preview-card__badge">
                      <${InfoIcon} />
                      Demo Request Preview — Not Confirmed
                    </span>

                    <h3 className="preview-card__title">
                      Request Preview for ${previewRequest.name}
                    </h3>

                    <p className="preview-card__notice">
                      Your reservation details passed client-side validation, but <strong>no table
                      has been reserved or confirmed</strong>. This portfolio demo runs locally
                      without a booking backend or live WhatsApp integration.
                    </p>

                    <div className="preview-summary">
                      <div>
                        <span className="preview-summary__label">Booking Status</span>
                        <span className="preview-summary__value" style=${{ color: 'var(--color-warning)' }}>
                          Local Demo Preview (Unconfirmed)
                        </span>
                      </div>
                      <div>
                        <span className="preview-summary__label">Guest Name</span>
                        <span className="preview-summary__value">${previewRequest.name}</span>
                      </div>
                      <div>
                        <span className="preview-summary__label">Email</span>
                        <span className="preview-summary__value">${previewRequest.email}</span>
                      </div>
                      <div>
                        <span className="preview-summary__label">Phone</span>
                        <span className="preview-summary__value">${previewRequest.phone}</span>
                      </div>
                      <div>
                        <span className="preview-summary__label">Date & Time</span>
                        <span className="preview-summary__value">
                          ${previewRequest.date} at ${previewRequest.time}
                        </span>
                      </div>
                      <div>
                        <span className="preview-summary__label">Party Size</span>
                        <span className="preview-summary__value">
                          ${previewRequest.guests}
                          ${Number(previewRequest.guests) === 1 ? ' Guest' : ' Guests'}
                        </span>
                      </div>
                      ${previewRequest.notes &&
                      html`
                        <div>
                          <span className="preview-summary__label">Notes</span>
                          <span className="preview-summary__value">${previewRequest.notes}</span>
                        </div>
                      `}
                    </div>

                    <div className="preview-card__actions">
                      <a
                        href=${whatsappPreviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--whatsapp btn--sm"
                      >
                        <${WhatsAppIcon} />
                        <span>Send via WhatsApp (Placeholder)</span>
                      </a>

                      <button type="button" className="btn btn--secondary btn--sm" onClick=${handleEdit}>
                        Edit Request
                      </button>

                      <button type="button" className="btn btn--ghost btn--sm" onClick=${handleReset}>
                        New Inquiry
                      </button>
                    </div>
                  </div>
                `
              : html`
                  <form onSubmit=${handleSubmit} noValidate aria-label="Reservation inquiry form">
                    ${submitAttempted &&
                    errorCount > 0 &&
                    html`
                      <div className="form-alert form-alert--error" role="alert">
                        Please review the ${errorCount} highlighted
                        ${errorCount === 1 ? ' field' : ' fields'} below before continuing.
                      </div>
                    `}

                    <div className="form-grid form-grid--2col">
                      <div className="form-field form-field--full">
                        <label className="form-label" htmlFor="res-name">
                          Full Name <span className="form-label__req" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="res-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          className="form-control"
                          placeholder="e.g., Eleanor Sterling"
                          value=${form.name}
                          onChange=${handleChange('name')}
                          aria-invalid=${Boolean(errors.name)}
                          aria-describedby=${errors.name ? 'res-name-err' : undefined}
                        />
                        ${errors.name &&
                        html`<span id="res-name-err" className="form-error">${errors.name}</span>`}
                      </div>

                      <div className="form-field">
                        <label className="form-label" htmlFor="res-email">
                          Email Address <span className="form-label__req" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="res-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          className="form-control"
                          placeholder="guest@example.com"
                          value=${form.email}
                          onChange=${handleChange('email')}
                          aria-invalid=${Boolean(errors.email)}
                          aria-describedby=${errors.email ? 'res-email-err' : undefined}
                        />
                        ${errors.email &&
                        html`<span id="res-email-err" className="form-error">${errors.email}</span>`}
                      </div>

                      <div className="form-field">
                        <label className="form-label" htmlFor="res-phone">
                          Phone Number <span className="form-label__req" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="res-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          className="form-control"
                          placeholder="+1 (555) 234-5678"
                          value=${form.phone}
                          onChange=${handleChange('phone')}
                          aria-invalid=${Boolean(errors.phone)}
                          aria-describedby=${errors.phone ? 'res-phone-err' : undefined}
                        />
                        ${errors.phone &&
                        html`<span id="res-phone-err" className="form-error">${errors.phone}</span>`}
                      </div>

                      <div className="form-field">
                        <label className="form-label" htmlFor="res-date">
                          Preferred Date <span className="form-label__req" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="res-date"
                          name="date"
                          type="date"
                          min=${minDate}
                          className="form-control"
                          value=${form.date}
                          onChange=${handleChange('date')}
                          aria-invalid=${Boolean(errors.date)}
                          aria-describedby=${errors.date ? 'res-date-err' : undefined}
                        />
                        ${errors.date &&
                        html`<span id="res-date-err" className="form-error">${errors.date}</span>`}
                      </div>

                      <div className="form-field">
                        <label className="form-label" htmlFor="res-time">
                          Seating Time <span className="form-label__req" aria-hidden="true">*</span>
                        </label>
                        <select
                          id="res-time"
                          name="time"
                          className="form-control"
                          value=${form.time}
                          onChange=${handleChange('time')}
                          aria-invalid=${Boolean(errors.time)}
                          aria-describedby=${errors.time ? 'res-time-err' : undefined}
                        >
                          ${RESTAURANT_INFO.timeSlots.map(
                            (slot) => html`<option key=${slot} value=${slot}>${slot}</option>`
                          )}
                        </select>
                        ${errors.time &&
                        html`<span id="res-time-err" className="form-error">${errors.time}</span>`}
                      </div>

                      <div className="form-field form-field--full">
                        <label className="form-label" htmlFor="res-guests">
                          Number of Guests <span className="form-label__req" aria-hidden="true">*</span>
                        </label>
                        <select
                          id="res-guests"
                          name="guests"
                          className="form-control"
                          value=${form.guests}
                          onChange=${handleChange('guests')}
                          aria-invalid=${Boolean(errors.guests)}
                          aria-describedby=${errors.guests ? 'res-guests-err' : undefined}
                        >
                          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(
                            (n) => html`
                              <option key=${n} value=${String(n)}>
                                ${n} ${n === 1 ? 'Guest' : 'Guests'}
                              </option>
                            `
                          )}
                        </select>
                        ${errors.guests &&
                        html`<span id="res-guests-err" className="form-error">${errors.guests}</span>`}
                      </div>

                      <div className="form-field form-field--full">
                        <label className="form-label" htmlFor="res-notes">
                          Dietary Notes or Special Occasion (Optional)
                        </label>
                        <textarea
                          id="res-notes"
                          name="notes"
                          className="form-control"
                          placeholder="Allergies, celebration preferences, or seating requests..."
                          value=${form.notes}
                          onChange=${handleChange('notes')}
                        ></textarea>
                      </div>

                      <div className="form-field form-field--full">
                        <button type="submit" className="btn btn--primary" style=${{ width: '100%' }}>
                          Preview Reservation Request
                        </button>
                      </div>
                    </div>
                  </form>
                `}
          </div>
        </div>
      </div>
    </section>
  `;
}
