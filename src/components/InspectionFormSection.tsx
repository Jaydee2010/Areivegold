import React, { useEffect, useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  FORM_ENDPOINT,
  PROPERTIES,
  WHATSAPP_DISPLAY_PHONE,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from '../data/estates';
import { useReveal } from '../hooks/useEditorialMotion';
import { MagneticButton } from './MagneticButton';

interface InspectionFormSectionProps {
  selectedUnit: string;
  onUnitChange: (unit: string) => void;
}

interface FormState {
  fullName: string;
  phone: string;
  preferredUnit: string;
  preferredDate: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  preferredUnit?: string;
  preferredDate?: string;
}

export function InspectionFormSection({
  selectedUnit,
  onUnitChange,
}: InspectionFormSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>(0.08);
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    preferredUnit: selectedUnit || '',
    preferredDate: '',
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [shakeForm, setShakeForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync unit selection when user clicks a CTA on a property card
  useEffect(() => {
    if (selectedUnit) {
      setForm((prev) => ({ ...prev, preferredUnit: selectedUnit }));
      setIsSubmitted(false);
    }
  }, [selectedUnit]);

  const todayIso = new Date().toISOString().split('T')[0];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digits = form.phone.replace(/[^\d+]/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Enter a valid WhatsApp or Nigerian phone number (min. 10 digits).';
    }

    if (!form.preferredUnit) {
      nextErrors.preferredUnit = 'Select an estate or unit type of interest.';
    }

    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Select your preferred inspection date.';
    } else if (form.preferredDate < todayIso) {
      nextErrors.preferredDate = 'Inspection date cannot be in the past.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setShakeForm(true);
      window.setTimeout(() => setShakeForm(false), 400);
      return;
    }

    setIsSubmitting(true);

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error('Submission failed');
        }
      }
      setIsSubmitted(true);
    } catch {
      setSubmitError(
        'Unable to send the request right now. Please try again or reach our desk directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm({
      fullName: '',
      phone: '',
      preferredUnit: '',
      preferredDate: '',
      notes: '',
    });
    onUnitChange('');
    setErrors({});
    setIsSubmitted(false);
  };

  const personalizedWhatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Good day Arievegold Concept, my name is ${
      form.fullName || 'a prospective buyer'
    }. I just submitted an inspection request for ${
      form.preferredUnit || 'your Abuja properties'
    } on ${form.preferredDate || 'my preferred date'}.${
      form.notes ? ` Notes: ${form.notes}` : ''
    }`
  )}`;

  return (
    <section
      id="book-inspection"
      ref={ref}
      className="py-16 sm:py-24 border-b border-[#E7E2D8] bg-[#FAF8F4]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Booking Guidance */}
          <div
            className={`lg:col-span-5 reveal-item ${
              isVisible ? 'is-visible' : ''
            }`}
          >
            <p className="text-xs font-semibold tracking-wide text-[#365314] mb-3">
              Site Inspection &amp; Estate Brochure
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-medium leading-[1.15] text-[#1C1917] mb-5">
              Schedule a physical or live-video inspection in Abuja.
            </h2>
            <p className="text-base leading-[1.65] text-[#57534E] mb-8">
              Submit your preferred estate unit and inspection date. Our
              Abuja development desk will confirm site access, share relevant
              floorplan briefs, and arrange either an in-person visit or a
              live WhatsApp walkthrough for diaspora buyers.
            </p>

            <div className="p-6 bg-[#F5F3EE] border border-[#E7E2D8] rounded-sm space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#365314]">
                  Need immediate coordination?
                </p>
                <p className="text-sm text-[#57534E] mt-1">
                  Speak directly with our Abuja desk on WhatsApp or call{' '}
                  <a
                    href="tel:+2348063990094"
                    className="font-semibold text-[#1C1917] tabular-nums hover:underline"
                  >
                    {WHATSAPP_DISPLAY_PHONE}
                  </a>
                  .
                </p>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#365314] hover:bg-[#2C4410] text-[#F5F3EE] text-xs sm:text-sm font-semibold rounded-sm transition-colors duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat Directly on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Form Card */}
          <div
            className={`lg:col-span-7 reveal-item ${
              isVisible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '110ms' }}
          >
            <div
              className={`p-6 sm:p-8 lg:p-10 bg-[#F5F3EE] border border-[#E7E2D8] rounded-sm ${
                shakeForm ? 'animate-shake' : ''
              }`}
            >
              {isSubmitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-6 sm:py-10 text-left space-y-5"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-sm bg-[#365314] text-[#F5F3EE]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-7 h-7"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        className="animate-checkmark"
                      />
                    </svg>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#365314] mb-1">
                      Inspection Request Received
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#1C1917]">
                      Thank you, {form.fullName}.
                    </h3>
                    <p className="text-sm sm:text-base text-[#57534E] mt-3 leading-[1.65]">
                      We have logged your inspection request for{' '}
                      <strong className="font-semibold text-[#1C1917]">
                        {form.preferredUnit}
                      </strong>{' '}
                      on{' '}
                      <strong className="font-semibold text-[#1C1917] tabular-nums">
                        {form.preferredDate}
                      </strong>
                      . Our Abuja team will follow up on{' '}
                      <span className="tabular-nums font-medium text-[#1C1917]">
                        {form.phone}
                      </span>
                      .
                    </p>
                    <p className="text-sm text-[#57534E] mt-2">
                      If your inspection request is urgent, you can continue
                      immediately on WhatsApp with your details pre-filled.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={personalizedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#9A3412] hover:bg-[#7C2D12] text-[#F5F3EE] text-sm font-semibold rounded-sm transition-colors duration-200 whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Continue on WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-3 text-sm font-semibold text-[#1C1917] border border-[#E7E2D8] hover:border-[#365314] rounded-sm transition-colors duration-200 cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Floating Label: Full Name */}
                    <div>
                      <div className="relative">
                        <input
                          id="inspection-full-name"
                          name="fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => {
                            setForm({ ...form, fullName: e.target.value });
                            if (errors.fullName) {
                              setErrors({ ...errors, fullName: undefined });
                            }
                          }}
                          placeholder=" "
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? 'error-full-name' : undefined
                          }
                          required
                          className={`peer w-full bg-[#FAF8F4] border rounded-sm px-4 pt-6 pb-2.5 text-sm text-[#1C1917] focus:outline-none focus:border-[#365314] transition-colors duration-200 ${
                            errors.fullName
                              ? 'border-[#9A3412]'
                              : 'border-[#E7E2D8]'
                          }`}
                        />
                        <label
                          htmlFor="inspection-full-name"
                          className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-[#57534E] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#365314]"
                        >
                          Full Name *
                        </label>
                      </div>
                      {errors.fullName && (
                        <p
                          id="error-full-name"
                          role="alert"
                          className="text-xs font-medium text-[#9A3412] mt-1.5"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Floating Label: WhatsApp / Phone */}
                    <div>
                      <div className="relative">
                        <input
                          id="inspection-phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: e.target.value });
                            if (errors.phone) {
                              setErrors({ ...errors, phone: undefined });
                            }
                          }}
                          placeholder=" "
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? 'error-phone' : undefined
                          }
                          required
                          className={`peer w-full bg-[#FAF8F4] border rounded-sm px-4 pt-6 pb-2.5 text-sm text-[#1C1917] tabular-nums focus:outline-none focus:border-[#365314] transition-colors duration-200 ${
                            errors.phone ? 'border-[#9A3412]' : 'border-[#E7E2D8]'
                          }`}
                        />
                        <label
                          htmlFor="inspection-phone"
                          className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-[#57534E] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#365314]"
                        >
                          WhatsApp / Phone Number *
                        </label>
                      </div>
                      {errors.phone && (
                        <p
                          id="error-phone"
                          role="alert"
                          className="text-xs font-medium text-[#9A3412] mt-1.5"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Preferred Estate or Unit Type */}
                    <div>
                      <label
                        htmlFor="inspection-unit"
                        className="block text-xs font-medium text-[#57534E] mb-1.5"
                      >
                        Preferred Estate or Unit Type *
                      </label>
                      <select
                        id="inspection-unit"
                        name="preferredUnit"
                        value={form.preferredUnit}
                        onChange={(e) => {
                          setForm({ ...form, preferredUnit: e.target.value });
                          onUnitChange(e.target.value);
                          if (errors.preferredUnit) {
                            setErrors({ ...errors, preferredUnit: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredUnit)}
                        aria-describedby={
                          errors.preferredUnit ? 'error-unit' : undefined
                        }
                        required
                        className={`w-full h-[52px] bg-[#FAF8F4] border rounded-sm px-3.5 text-sm text-[#1C1917] focus:outline-none focus:border-[#365314] transition-colors duration-200 ${
                          errors.preferredUnit
                            ? 'border-[#9A3412]'
                            : 'border-[#E7E2D8]'
                        }`}
                      >
                        <option value="">Select estate or unit type</option>
                        {PROPERTIES.map((prop) => (
                          <option key={prop.id} value={prop.unitTypeValue}>
                            {prop.unitTypeValue}
                          </option>
                        ))}
                        <option value="General Estate Briefing & Brochure">
                          General Estate Briefing &amp; Brochure
                        </option>
                      </select>
                      {errors.preferredUnit && (
                        <p
                          id="error-unit"
                          role="alert"
                          className="text-xs font-medium text-[#9A3412] mt-1.5"
                        >
                          {errors.preferredUnit}
                        </p>
                      )}
                    </div>

                    {/* Preferred Inspection Date */}
                    <div>
                      <label
                        htmlFor="inspection-date"
                        className="block text-xs font-medium text-[#57534E] mb-1.5"
                      >
                        Preferred Inspection Date *
                      </label>
                      <input
                        id="inspection-date"
                        name="preferredDate"
                        type="date"
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) => {
                          setForm({ ...form, preferredDate: e.target.value });
                          if (errors.preferredDate) {
                            setErrors({ ...errors, preferredDate: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={
                          errors.preferredDate ? 'error-date' : undefined
                        }
                        required
                        className={`w-full h-[52px] bg-[#FAF8F4] border rounded-sm px-3.5 text-sm text-[#1C1917] tabular-nums focus:outline-none focus:border-[#365314] transition-colors duration-200 ${
                          errors.preferredDate
                            ? 'border-[#9A3412]'
                            : 'border-[#E7E2D8]'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p
                          id="error-date"
                          role="alert"
                          className="text-xs font-medium text-[#9A3412] mt-1.5"
                        >
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Floating Label: Notes / Questions */}
                  <div className="relative">
                    <textarea
                      id="inspection-notes"
                      name="notes"
                      rows={4}
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      placeholder=" "
                      className="peer w-full bg-[#FAF8F4] border border-[#E7E2D8] rounded-sm px-4 pt-6 pb-3 text-sm text-[#1C1917] focus:outline-none focus:border-[#365314] transition-colors duration-200 resize-y"
                    />
                    <label
                      htmlFor="inspection-notes"
                      className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-[#57534E] transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-[#365314]"
                    >
                      Notes / Questions (e.g. physical vs. live-video walkthrough, floorplan inquiry)
                    </label>
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[#9A3412]"
                    >
                      {submitError}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <MagneticButton
                      type="submit"
                      className="px-6 py-3.5 bg-[#9A3412] hover:bg-[#7C2D12] text-[#F5F3EE] text-sm font-semibold rounded-sm"
                    >
                      <span>
                        {isSubmitting
                          ? 'Submitting Request...'
                          : 'Request Site Inspection'}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </MagneticButton>

                    <span className="text-xs text-[#57534E]">
                      Direct inquiry · No obligation before inspection
                    </span>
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
