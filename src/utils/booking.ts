import { CONTACT_INFO, GalleryCategory, GalleryItem, ServiceName, SERVICE_NAMES } from '../data/eventData';

export interface BookingFormValues {
  fullName: string;
  phone: string;
  email: string;
  eventType: ServiceName;
  eventDate: string;
  guestCount: string;
  notes: string;
}

export interface BookingValidationErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  eventType?: string;
  eventDate?: string;
  guestCount?: string;
}

export const INITIAL_BOOKING_VALUES: BookingFormValues = {
  fullName: '',
  phone: '',
  email: '',
  eventType: 'Weddings',
  eventDate: '',
  guestCount: '',
  notes: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateBookingForm(values: BookingFormValues): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const phoneDigits = values.phone.replace(/[^\d]/g, '');
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  if (values.email.trim() && !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address or leave it blank.';
  }

  if (!SERVICE_NAMES.includes(values.eventType)) {
    errors.eventType = 'Please choose an event service.';
  }

  if (!values.eventDate.trim()) {
    errors.eventDate = 'Please select your preferred event date.';
  }

  const parsedGuests = Number(values.guestCount);
  if (!values.guestCount.trim() || !Number.isFinite(parsedGuests) || parsedGuests < 1 || parsedGuests > 10000) {
    errors.guestCount = 'Please enter an estimated guest count (at least 1).';
  }

  return errors;
}

export function hasValidationErrors(errors: BookingValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatEventDate(isoDate: string): string {
  if (!isoDate) return 'To be confirmed';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return isoDate;
  }
  const [year, month, day] = parts;
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function buildWhatsAppBookingUrl(values: BookingFormValues): string {
  const lines = [
    `Hello Event By Koosvic! I would like to request a booking quote:`,
    ``,
    `• Name: ${values.fullName.trim()}`,
    `• Phone / WhatsApp: ${values.phone.trim()}`,
  ];

  if (values.email.trim()) {
    lines.push(`• Email: ${values.email.trim()}`);
  }

  lines.push(`• Event Type: ${values.eventType}`);
  lines.push(`• Event Date: ${formatEventDate(values.eventDate)}`);
  lines.push(`• Estimated Guests: ${values.guestCount.trim()}`);

  if (values.notes.trim()) {
    lines.push(`• Event Vision & Notes: ${values.notes.trim()}`);
  }

  lines.push(``, `Looking forward to making this event unforgettable!`);

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${CONTACT_INFO.whatsappInternational}?text=${encoded}`;
}

export function buildDirectWhatsAppUrl(message?: string): string {
  if (!message) {
    return `https://wa.me/${CONTACT_INFO.whatsappInternational}`;
  }
  return `https://wa.me/${CONTACT_INFO.whatsappInternational}?text=${encodeURIComponent(message)}`;
}

export function filterGalleryItems(items: GalleryItem[], category: GalleryCategory): GalleryItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function getNextLightboxIndex(
  currentIndex: number,
  totalItems: number,
  direction: 'next' | 'prev'
): number {
  if (totalItems <= 0) return -1;
  if (direction === 'next') {
    return (currentIndex + 1) % totalItems;
  }
  return (currentIndex - 1 + totalItems) % totalItems;
}
