import { useEffect, useState, type FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react';
import { CONTACT_INFO, SERVICE_NAMES, type ServiceName } from '../data/eventData';
import {
  buildWhatsAppBookingUrl,
  formatEventDate,
  hasValidationErrors,
  INITIAL_BOOKING_VALUES,
  validateBookingForm,
  type BookingFormValues,
  type BookingValidationErrors,
} from '../utils/booking';

interface BookingSectionProps {
  selectedService: ServiceName;
  serviceSelectionToken: number;
}

export function BookingSection({ selectedService, serviceSelectionToken }: BookingSectionProps) {
  const [values, setValues] = useState<BookingFormValues>({
    ...INITIAL_BOOKING_VALUES,
    eventType: selectedService,
  });
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submittedBooking, setSubmittedBooking] = useState<BookingFormValues | null>(null);

  useEffect(() => {
    setValues((prev) => ({ ...prev, eventType: selectedService }));
    if (serviceSelectionToken > 0) {
      setSubmittedBooking(null);
      setErrors((prev) => ({ ...prev, eventType: undefined }));
    }
  }, [selectedService, serviceSelectionToken]);

  const updateField = <K extends keyof BookingFormValues>(field: K, value: BookingFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(values);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedBooking({ ...values });
  };

  const handleEditInquiry = () => {
    setSubmittedBooking(null);
  };

  const handleReset = () => {
    setSubmittedBooking(null);
    setValues({ ...INITIAL_BOOKING_VALUES, eventType: selectedService });
    setErrors({});
  };

  const whatsAppUrl = submittedBooking ? buildWhatsAppBookingUrl(submittedBooking) : '';

  return (
    <section id="booking" className="scroll-mt-20 border-t border-[#4B2410]/10 bg-[#F7F1E8]/65 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p
              className="text-3xl text-[#C49112] sm:text-4xl"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              Reserve Your Date
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#4B2410] sm:text-4xl lg:text-[42px]">
              Request a Bespoke Event Quote
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B2410]/80">
              Share your event date, guest count, and styling vision. Once submitted, you can send
              your structured inquiry straight to our WhatsApp concierge for rapid date confirmation
              and a tailored moodboard.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#4B2410]/12 pt-7 text-sm text-[#4B2410]/85">
              <div>
                <p className="font-serif text-base font-semibold text-[#4B2410]">
                  01. Share Your Vision
                </p>
                <p className="mt-1 text-[#4B2410]/70">
                  Tell us your occasion, estimated guests, and preferred colors or florals.
                </p>
              </div>
              <div>
                <p className="font-serif text-base font-semibold text-[#4B2410]">
                  02. Instant WhatsApp Handoff
                </p>
                <p className="mt-1 text-[#4B2410]/70">
                  Your details format neatly into a pre-filled WhatsApp message directly to{' '}
                  <span className="font-medium text-[#4B2410] tabular-nums">
                    {CONTACT_INFO.primaryPhoneDisplay}
                  </span>
                  .
                </p>
              </div>
              <div>
                <p className="font-serif text-base font-semibold text-[#4B2410]">
                  03. Tailored Proposal &amp; Site Visit
                </p>
                <p className="mt-1 text-[#4B2410]/70">
                  We confirm availability, walk your venue, and deliver a complete styling quote.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form / Confirmation Container */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#4B2410]/10 bg-white p-6 shadow-md sm:p-8 lg:p-10">
              {submittedBooking ? (
                <div className="reveal-up" data-testid="booking-confirmation">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-7 w-7 shrink-0 text-[#C49112]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#9E730B]">
                        Inquiry Prepared Successfully
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#4B2410] sm:text-3xl">
                        Thank You, {submittedBooking.fullName}!
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B2410]/75">
                        Your booking summary for{' '}
                        <span className="font-semibold text-[#4B2410]">
                          {submittedBooking.eventType}
                        </span>{' '}
                        is ready. Tap the button below to send all your event details directly to
                        Event By Koosvic on WhatsApp for priority scheduling.
                      </p>
                    </div>
                  </div>

                  {/* Clean Structured Summary */}
                  <dl className="mt-7 divide-y divide-[#4B2410]/10 rounded-2xl border border-[#4B2410]/10 bg-[#FAF7F2] px-5 py-2 text-sm">
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-[#6B3E26]">Event Type</dt>
                      <dd className="font-semibold text-[#4B2410]">{submittedBooking.eventType}</dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-[#6B3E26]">Preferred Date</dt>
                      <dd className="font-semibold text-[#4B2410]">
                        {formatEventDate(submittedBooking.eventDate)}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-[#6B3E26]">Estimated Guests</dt>
                      <dd className="font-semibold text-[#4B2410] tabular-nums">
                        {submittedBooking.guestCount} Guests
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 py-3">
                      <dt className="text-[#6B3E26]">Phone / WhatsApp</dt>
                      <dd className="font-semibold text-[#4B2410] tabular-nums">
                        {submittedBooking.phone}
                      </dd>
                    </div>
                    {submittedBooking.email.trim() && (
                      <div className="flex flex-wrap justify-between gap-2 py-3">
                        <dt className="text-[#6B3E26]">Email</dt>
                        <dd className="font-semibold text-[#4B2410]">{submittedBooking.email}</dd>
                      </div>
                    )}
                    {submittedBooking.notes.trim() && (
                      <div className="py-3">
                        <dt className="text-[#6B3E26]">Event Vision &amp; Notes</dt>
                        <dd className="mt-1 leading-relaxed text-[#4B2410]">
                          {submittedBooking.notes}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {/* Primary WhatsApp Send CTA */}
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#C49112] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#4B2410] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49112]"
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      <span>Send Booking via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleEditInquiry}
                      className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#4B2410]/20 px-5 py-3 text-sm font-semibold text-[#4B2410] transition-colors hover:border-[#C49112] hover:text-[#9E730B]"
                    >
                      <span>Edit Details</span>
                    </button>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#6B3E26] transition-colors hover:text-[#4B2410]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Start a new inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="booking-full-name"
                        className="mb-1.5 block text-sm font-medium text-[#4B2410]"
                      >
                        Full Name <span className="text-[#C49112]">*</span>
                      </label>
                      <input
                        id="booking-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Akosua Mensah"
                        value={values.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'booking-full-name-error' : undefined}
                        className={`min-h-[46px] w-full rounded-xl border bg-[#FAF7F2]/60 px-4 py-2.5 text-sm text-[#4B2410] placeholder:text-[#4B2410]/40 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C49112]/40 ${
                          errors.fullName
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-[#4B2410]/18 focus:border-[#C49112]'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="booking-full-name-error" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Phone / WhatsApp */}
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-1.5 block text-sm font-medium text-[#4B2410]"
                      >
                        Phone / WhatsApp Number <span className="text-[#C49112]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="e.g. 024 232 6069"
                        value={values.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                        className={`min-h-[46px] w-full rounded-xl border bg-[#FAF7F2]/60 px-4 py-2.5 text-sm text-[#4B2410] placeholder:text-[#4B2410]/40 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C49112]/40 ${
                          errors.phone
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-[#4B2410]/18 focus:border-[#C49112]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="booking-phone-error" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Email (optional) */}
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="mb-1.5 block text-sm font-medium text-[#4B2410]"
                      >
                        Email <span className="font-normal text-[#4B2410]/55">(Optional)</span>
                      </label>
                      <input
                        id="booking-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'booking-email-error' : undefined}
                        className={`min-h-[46px] w-full rounded-xl border bg-[#FAF7F2]/60 px-4 py-2.5 text-sm text-[#4B2410] placeholder:text-[#4B2410]/40 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C49112]/40 ${
                          errors.email
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-[#4B2410]/18 focus:border-[#C49112]'
                        }`}
                      />
                      {errors.email && (
                        <p id="booking-email-error" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Event Type Dropdown */}
                    <div>
                      <label
                        htmlFor="booking-event-type"
                        className="mb-1.5 block text-sm font-medium text-[#4B2410]"
                      >
                        Event Type <span className="text-[#C49112]">*</span>
                      </label>
                      <select
                        id="booking-event-type"
                        name="eventType"
                        value={values.eventType}
                        onChange={(e) => updateField('eventType', e.target.value as ServiceName)}
                        aria-invalid={Boolean(errors.eventType)}
                        className="min-h-[46px] w-full rounded-xl border border-[#4B2410]/18 bg-[#FAF7F2]/60 px-4 py-2.5 text-sm text-[#4B2410] transition-colors focus:border-[#C49112] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C49112]/40"
                      >
                        {SERVICE_NAMES.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Event Date */}
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="mb-1.5 block text-sm font-medium text-[#4B2410]"
                      >
                        Event Date <span className="text-[#C49112]">*</span>
                      </label>
                      <input
                        id="booking-date"
                        name="eventDate"
                        type="date"
                        value={values.eventDate}
                        onChange={(e) => updateField('eventDate', e.target.value)}
                        aria-invalid={Boolean(errors.eventDate)}
                        aria-describedby={errors.eventDate ? 'booking-date-error' : undefined}
                        className={`min-h-[46px] w-full rounded-xl border bg-[#FAF7F2]/60 px-4 py-2.5 text-sm text-[#4B2410] transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C49112]/40 ${
                          errors.eventDate
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-[#4B2410]/18 focus:border-[#C49112]'
                        }`}
                      />
                      {errors.eventDate && (
                        <p id="booking-date-error" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.eventDate}
                        </p>
                      )}
                    </div>

                    {/* Estimated Guest Count */}
                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="mb-1.5 block text-sm font-medium text-[#4B2410]"
                      >
                        Estimated Guest Count <span className="text-[#C49112]">*</span>
                      </label>
                      <input
                        id="booking-guests"
                        name="guestCount"
                        type="number"
                        min={1}
                        max={10000}
                        placeholder="e.g. 150"
                        value={values.guestCount}
                        onChange={(e) => updateField('guestCount', e.target.value)}
                        aria-invalid={Boolean(errors.guestCount)}
                        aria-describedby={errors.guestCount ? 'booking-guests-error' : undefined}
                        className={`min-h-[46px] w-full rounded-xl border bg-[#FAF7F2]/60 px-4 py-2.5 text-sm text-[#4B2410] placeholder:text-[#4B2410]/40 tabular-nums transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C49112]/40 ${
                          errors.guestCount
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-[#4B2410]/18 focus:border-[#C49112]'
                        }`}
                      />
                      {errors.guestCount && (
                        <p id="booking-guests-error" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.guestCount}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Event Vision / Notes */}
                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="mb-1.5 block text-sm font-medium text-[#4B2410]"
                    >
                      Event Vision / Notes
                    </label>
                    <textarea
                      id="booking-notes"
                      name="notes"
                      rows={4}
                      placeholder="Tell us about your venue, color palette, floral style, or special touches you envision..."
                      value={values.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      className="w-full rounded-xl border border-[#4B2410]/18 bg-[#FAF7F2]/60 px-4 py-3 text-sm leading-relaxed text-[#4B2410] placeholder:text-[#4B2410]/40 transition-colors focus:border-[#C49112] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C49112]/40"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#4B2410] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#C49112] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49112]"
                    >
                      <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                      <span>Submit Booking Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
