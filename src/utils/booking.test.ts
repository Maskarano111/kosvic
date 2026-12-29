import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppBookingUrl,
  filterGalleryItems,
  formatEventDate,
  getNextLightboxIndex,
  hasValidationErrors,
  validateBookingForm,
  type BookingFormValues,
} from './booking';
import { GALLERY_ITEMS } from '../data/eventData';

test('validateBookingForm catches missing required fields and invalid email', () => {
  const empty: BookingFormValues = {
    fullName: '',
    phone: '123',
    email: 'invalid-email',
    eventType: 'Weddings',
    eventDate: '',
    guestCount: '0',
    notes: '',
  };

  const errors = validateBookingForm(empty);
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.eventDate);
  assert.ok(errors.guestCount);
});

test('validateBookingForm accepts valid booking with optional blank email', () => {
  const valid: BookingFormValues = {
    fullName: 'Ama Serwaa',
    phone: '0242326069',
    email: '',
    eventType: 'Balloon Decor',
    eventDate: '2027-04-18',
    guestCount: '120',
    notes: 'Gold and blush organic arch for a birthday lounge',
  };

  const errors = validateBookingForm(valid);
  assert.equal(hasValidationErrors(errors), false);
});

test('buildWhatsAppBookingUrl produces properly encoded wa.me link with all user fields', () => {
  const values: BookingFormValues = {
    fullName: 'Kwame Boateng',
    phone: '+233 59 885 7279',
    email: 'kwame@example.com',
    eventType: 'Corporate Events',
    eventDate: '2027-06-12',
    guestCount: '180',
    notes: 'Black-tie awards dinner with fairy lights',
  };

  const url = buildWhatsAppBookingUrl(values);
  assert.ok(url.startsWith('https://wa.me/233242326069?text='));

  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Kwame Boateng/);
  assert.match(decoded, /\+233 59 885 7279/);
  assert.match(decoded, /kwame@example\.com/);
  assert.match(decoded, /Corporate Events/);
  assert.match(decoded, /12 June 2027/);
  assert.match(decoded, /180/);
  assert.match(decoded, /Black-tie awards dinner with fairy lights/);
});

test('formatEventDate formats ISO date into readable British luxury date format', () => {
  assert.equal(formatEventDate('2027-08-24'), '24 August 2027');
  assert.equal(formatEventDate(''), 'To be confirmed');
});

test('filterGalleryItems returns all items for All and exact subset for each category', () => {
  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'All').length, 12);
  const weddings = filterGalleryItems(GALLERY_ITEMS, 'Weddings');
  assert.equal(weddings.length, 2);
  assert.ok(weddings.every((item) => item.category === 'Weddings'));
});

test('getNextLightboxIndex wraps cleanly at both ends', () => {
  assert.equal(getNextLightboxIndex(0, 4, 'next'), 1);
  assert.equal(getNextLightboxIndex(3, 4, 'next'), 0);
  assert.equal(getNextLightboxIndex(0, 4, 'prev'), 3);
  assert.equal(getNextLightboxIndex(2, 4, 'prev'), 1);
  assert.equal(getNextLightboxIndex(0, 0, 'next'), -1);
});
