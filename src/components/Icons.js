import { html } from '../utils/html.js';

export function CrestIcon({ className = '' }) {
  return html`
    <svg
      className=${className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
      <path
        d="M11 26L13.5 14L20 19.5L26.5 14L29 26H11Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="13.5" cy="11.5" r="1.25" fill="currentColor" />
      <circle cx="20" cy="9.5" r="1.5" fill="currentColor" />
      <circle cx="26.5" cy="11.5" r="1.25" fill="currentColor" />
      <path d="M13 29.5H27" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  `;
}

export function MenuIcon() {
  return html`
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  `;
}

export function CloseIcon() {
  return html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  `;
}

export function ArrowRightIcon() {
  return html`
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12H19M13 6L19 12L13 18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  `;
}

export function ChevronLeftIcon() {
  return html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  `;
}

export function ChevronRightIcon() {
  return html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  `;
}

export function MapPinIcon() {
  return html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21C15.5 17.4 19 13.8 19 9.8C19 6.04 15.87 3 12 3C8.13 3 5 6.04 5 9.8C5 13.8 8.5 17.4 12 21Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="9.8" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  `;
}

export function PhoneIcon() {
  return html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5.5 4.5H9L10.7 8.8L8.6 10.3C9.65 12.45 11.55 14.35 13.7 15.4L15.2 13.3L19.5 15V18.5C19.5 19.33 18.83 20 18 20C10.82 20 5 14.18 5 7C5 6.17 5.67 5.5 6.5 5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  `;
}

export function ClockIcon() {
  return html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7.5V12L15 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  `;
}

export function WhatsAppIcon() {
  return html`
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.2C7.14 3.2 3.2 7.14 3.2 12C3.2 13.73 3.7 15.34 4.57 16.7L3.5 20.5L7.43 19.46C8.77 20.25 10.33 20.7 12 20.7C16.86 20.7 20.8 16.76 20.8 11.9C20.8 7.04 16.86 3.2 12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.3 8.9C9.1 8.45 8.88 8.44 8.69 8.43H8.17C7.98 8.43 7.68 8.5 7.42 8.78C7.17 9.06 6.45 9.73 6.45 11.1C6.45 12.47 7.45 13.8 7.59 13.98C7.73 14.16 9.53 17.07 12.37 18.2C14.72 19.13 15.2 18.95 15.72 18.9C16.24 18.85 17.39 18.21 17.62 17.55C17.85 16.89 17.85 16.33 17.78 16.21C17.71 16.09 17.52 16.02 17.24 15.88C16.96 15.74 15.59 15.06 15.33 14.97C15.07 14.88 14.88 14.83 14.7 15.11C14.52 15.39 13.99 16.02 13.83 16.21C13.67 16.4 13.51 16.42 13.23 16.28C12.95 16.14 12.05 15.84 10.98 14.89C10.15 14.15 9.59 13.24 9.43 12.96C9.27 12.68 9.41 12.53 9.55 12.39C9.68 12.26 9.83 12.06 9.97 11.9C10.11 11.74 10.16 11.62 10.25 11.43C10.34 11.24 10.3 11.08 10.23 10.94C10.16 10.8 9.61 9.43 9.3 8.9Z"
        fill="currentColor"
      />
    </svg>
  `;
}

export function InfoIcon() {
  return html`
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 10.5V16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="12" cy="7.5" r="1" fill="currentColor" />
    </svg>
  `;
}
