import React, { useEffect, useMemo, useRef, useState } from 'react';
import { submitClientCapture } from '../../services/submit.js';
import '../../styles/contact-form.css';

const TURNSTILE_SITE_KEY = import.meta.env?.VITE_TURNSTILE_SITE_KEY?.trim() || '';

const DEMO_INTENTION = 'Metamorphosys Demo';

const ALLOWED_DOC_EXTENSIONS = ['pdf', 'doc', 'docx', 'jpg', 'jpeg'];

const ALLOWED_DOC_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
];

const COUNTRY_CONFIG = {
  india: {
    currency: 'INR',
    phoneCode: '+91',
    phoneLength: 10,
    phonePlaceholder: 'XXXXX XXXXX',
    idTypes: [
      { value: 'aadhaar', text: 'Aadhaar Card' },
      { value: 'pan', text: 'PAN Card' },
      { value: 'driver_license', text: 'Driving Licence' },
      { value: 'passport', text: 'Passport' },
      { value: 'voter_id', text: 'Voter ID' },
    ],
  },
  usa: {
    currency: 'USD',
    phoneCode: '+1',
    phoneLength: 10,
    phonePlaceholder: 'XXX XXX XXXX',
    idTypes: [
      { value: 'ssn', text: 'Social Security Number (SSN)' },
      { value: 'driver_license', text: "Driver's License" },
      { value: 'passport', text: 'Passport' },
    ],
  },
  uae: {
    currency: 'AED',
    phoneCode: '+971',
    phoneLength: 9,
    phonePlaceholder: 'XX XXX XXXX',
    idTypes: [
      { value: 'emirates_id', text: 'Emirates ID' },
      { value: 'driver_license', text: 'Driving Licence' },
      { value: 'passport', text: 'Passport' },
    ],
  },
};

const STEPS = [
  {
    short: 'You',
    eyebrow: 'Step 1 of 3',
    estimate: '≈ 1 min',
    title: 'Let’s start with you',
    copy: 'Tell us who we’ll be speaking with—or call our Dubai/Pune desk directly for an immediate conversation.',
  },
  {
    short: 'Company',
    eyebrow: 'Step 2 of 3',
    estimate: '≈ 2 min',
    title: 'Your business at a glance',
    copy: 'Used once to tailor your walkthrough and prepare NDA-ready scoping.',
  },
  {
    short: 'Verify',
    eyebrow: 'Step 3 of 3',
    estimate: '≈ 1 min',
    title: 'Secure verification',
    copy: 'Complete one-time onboarding verification so our principals can share protected environment access.',
  },
];

function isAllowedDocumentFile(file) {
  const name = String(file?.name || '');
  const ext = name.includes('.') ? name.split('.').pop().toLowerCase() : '';
  if (!ALLOWED_DOC_EXTENSIONS.includes(ext)) return false;
  const mime = String(file?.type || '').toLowerCase();
  if (!mime || mime === 'application/octet-stream') return true;
  return ALLOWED_DOC_MIME_TYPES.includes(mime);
}

function normalizeWebsiteUrl(value) {
  const website = String(value || '').trim();
  if (!website || /[\s\\]/.test(website)) return '';
  const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(website) ? website : 'https://' + website;
  try {
    const url = new URL(candidate);
    const hasHost = url.hostname.includes('.') || url.hostname.startsWith('[');
    return ['https:', 'http:'].includes(url.protocol) && hasHost && !url.username && !url.password
      ? candidate : '';
  } catch {
    return '';
  }
}

function isValidField(field) {
  let message = '';
  if (field.type === 'text' && field.required && !field.value.trim()) {
    message = 'Please fill out this field.';
  } else if (field.name === 'websiteUrl' && !normalizeWebsiteUrl(field.value)) {
    message = 'Enter a valid website, such as company.com.';
  }
  field.setCustomValidity(message);
  return field.checkValidity();
}

function normalizePhoneNumber(value, phoneCode) {
  const digits = value.replace(/\D/g, '');
  const prefix = phoneCode.slice(1);
  if (!value.trimStart().startsWith('+')) return digits;
  return digits.startsWith(prefix) && digits.length > prefix.length
    ? digits.slice(prefix.length)
    : '+' + digits;
}

function ChevronRight() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m7.5 4.5 5 5.5-5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowLeft() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m12.5 4.5-5 5.5 5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m5 10.2 3.2 3.2L15.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UploadCloud() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 18.5H5.8A3.8 3.8 0 0 1 5 11a7 7 0 0 1 13.6 1.8 3 3 0 0 1-.6 5.9h-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 20V10m0 0-3.5 3.5M12 10l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Lock() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="4.5" y="8.5" width="11" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 8.5V6a3 3 0 0 1 6 0v2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function TurnstileWidget({ siteKey }) {
  useEffect(() => {
    if (typeof document === 'undefined' || !siteKey) return;
    if (document.querySelector('script[data-turnstile-loader]')) return;
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true;
    script.defer = true;
    script.dataset.turnstileLoader = 'true';
    document.head.appendChild(script);
  }, [siteKey]);

  return <div className="cf-turnstile mb-3" data-sitekey={siteKey} />;
}

export default function ClientCaptureForm() {
  const [activeStep, setActiveStep] = useState(0);
  const [country, setCountry] = useState('uae');
  const [currency, setCurrency] = useState('AED');
  const [idType, setIdType] = useState('emirates_id');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [documentName, setDocumentName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [fieldError, setFieldError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const formRef = useRef(null);
  const cardRef = useRef(null);
  const headingRef = useRef(null);
  const submitLock = useRef(false);

  const countryConfig = useMemo(() => COUNTRY_CONFIG[country] || COUNTRY_CONFIG.uae, [country]);
  const step = STEPS[activeStep];

  const moveToStep = (nextStep) => {
    setFieldError('');
    setActiveStep(nextStep);
    window.requestAnimationFrame(() => {
      const heading = headingRef.current;
      if (!heading) return;

      heading.focus({ preventScroll: true });
      const { top, bottom } = heading.getBoundingClientRect();
      const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
      const viewport = window.visualViewport;
      const viewportTop = viewport?.offsetTop ?? 0;
      const viewportBottom = viewportTop + (viewport?.height ?? window.innerHeight);
      if (top < Math.max(headerBottom, viewportTop) || bottom > viewportBottom) {
        cardRef.current?.scrollIntoView({ block: 'start' });
      }
    });
  };

  const validateStep = (stepIndex) => {
    const panel = formRef.current?.querySelector(`[data-form-step="${stepIndex}"]`);
    const invalidField = panel ? [...panel.querySelectorAll('input, select')].find((field) => !isValidField(field)) : null;
    if (invalidField) {
      invalidField.reportValidity();
      return false;
    }
    return true;
  };

  const handleCountryChange = (event) => {
    const nextCountry = event.target.value;
    const nextConfig = COUNTRY_CONFIG[nextCountry];
    if (!nextConfig || nextCountry === country) return;
    setCountry(nextCountry);
    setCurrency(nextConfig.currency);
    setIdType(nextConfig.idTypes[0].value);
    setPhoneNumber((number) => normalizePhoneNumber(number, nextConfig.phoneCode));
    // Verification details from the previous country no longer apply.
    for (const name of ['idNumber', 'idDocument']) {
      const field = formRef.current?.elements.namedItem(name);
      if (field) field.value = '';
    }
    setDocumentName('');
  };

  const handlePhoneInput = (event) => {
    setPhoneNumber(normalizePhoneNumber(event.target.value, countryConfig.phoneCode));
  };

  const handleDocumentChange = (event) => {
    const file = event.target.files?.[0];
    if (file && (!file.size || !isAllowedDocumentFile(file))) {
      event.target.value = '';
      setDocumentName('');
      setFieldError(file.size ? 'Please upload a PDF, DOC, DOCX, or JPG file.' : 'Please choose a file that is not empty.');
      return;
    }
    setDocumentName(file?.name || '');
    setFieldError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitLock.current) return;
    if (activeStep < STEPS.length - 1) {
      if (validateStep(activeStep)) moveToStep(activeStep + 1);
      return;
    }
    const form = event.currentTarget;
    const raw = new FormData(form);

    // Anti-spam Honeypot Check
    if (String(raw.get('companyWebsite') || '').trim()) {
      form.reset();
      setFieldError('');
      setCountry('uae');
      setCurrency('AED');
      setIdType('emirates_id');
      setPhoneNumber('');
      setDocumentName('');
      setActiveStep(0);
      setFormKey((key) => key + 1);
      setSuccessMessage('Your demo request has been received.');
      return;
    }

    const invalidField = [...form.querySelectorAll('input, select')].find((field) => !isValidField(field));

    if (invalidField) {
      const invalidStep = Number(invalidField.closest('[data-form-step]')?.dataset.formStep || 0);
      if (invalidStep !== activeStep) moveToStep(invalidStep);
      window.requestAnimationFrame(() => invalidField.reportValidity());
      return;
    }

    const turnstileToken = String(raw.get('cf-turnstile-response') || '').trim();
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setFieldError('Please complete the human verification challenge before submitting.');
      return;
    }

    submitLock.current = true;
    setFieldError('');
    setIsSubmitting(true);

    try {
      const payload = new FormData();
      const salutation = String(raw.get('salutation') || '').trim();
      const fullName = String(raw.get('fullName') || '').trim();
      const submittedPhoneNumber = String(raw.get('phoneNumber') || '').trim();
      const idDocument = raw.get('idDocument');

      raw.set('websiteUrl', normalizeWebsiteUrl(raw.get('websiteUrl')));

      payload.append('company_name', String(raw.get('companyName') || '').trim());
      payload.append('contact_person', [salutation, fullName].filter(Boolean).join(' '));
      payload.append('email', String(raw.get('businessEmail') || '').trim());
      payload.append('phone', `${countryConfig.phoneCode}${submittedPhoneNumber}`);
      payload.append('intention_of_filling', DEMO_INTENTION);
      payload.append('service_requested', DEMO_INTENTION);

      const captureKeys = [
        'salutation',
        'fullName',
        'businessEmail',
        'jobRole',
        'country',
        'phoneCode',
        'phoneNumber',
        'mobileCode',
        'mobileNumber',
        'companyName',
        'websiteUrl',
        'industry',
        'companySize',
        'billingAddress',
        'city',
        'state',
        'zipCode',
        'billingCurrency',
        'idType',
        'idNumber',
      ];

      for (const key of captureKeys) {
        const value = String(raw.get(key) || '').trim();
        if (value) payload.append(key, value);
      }
      if (turnstileToken) payload.append('turnstile_token', turnstileToken);

      if (!(idDocument instanceof File) || idDocument.size === 0) {
        throw new Error('Please attach an identity document to continue.');
      }
      if (!isAllowedDocumentFile(idDocument)) {
        throw new Error('Please upload a PDF, DOC, DOCX, or JPG file.');
      }
      payload.append('idDocument', idDocument, idDocument.name);

      const result = await submitClientCapture(payload);
      form.reset();
      setCountry('uae');
      setCurrency('AED');
      setIdType('emirates_id');
      setPhoneNumber('');
      setDocumentName('');
      setActiveStep(0);
      setFormKey((key) => key + 1);
      setSuccessMessage(typeof result.message === 'string' && result.message.trim()
        ? result.message : 'Your demo request has been received.');
    } catch (error) {
      setFieldError(error instanceof Error ? error.message : String(error));
    } finally {
      submitLock.current = false;
      setIsSubmitting(false);
    }
  };

  const startAnotherRequest = () => {
    setSuccessMessage('');
    setFieldError('');
    setActiveStep(0);
  };

  return (
    <section className="mt-form" data-mt-form="client-capture" ref={cardRef}>
      {successMessage ? (
        <div className="mt-success" role="status">
          <span className="mt-success__icon"><Check /></span>
          <h2>Request received. We’ll take it from here.</h2>
          <p>{successMessage}</p>
          <p className="mt-success__note">
            Our team will review your details and contact you with the next steps.
          </p>
          <button type="button" className="mt-secondary-button" onClick={startAnotherRequest}>
            Submit another request
          </button>
        </div>
      ) : (
        <div className="mt-form-scrollable flex flex-col flex-1">
          <header className="mt-form__header">
            <div className="mt-form__heading">
              <div>
                <h2 tabIndex="-1" ref={headingRef}>{step.title}</h2>
                <p>{step.copy}</p>
              </div>
              <span className="mt-time num">{step.eyebrow} · {step.estimate}</span>
            </div>

            <ol
              className="mt-progress"
              aria-label="Form progress"
              style={{ '--active-step': activeStep }}
            >
              {STEPS.map((item, index) => {
                const isComplete = index < activeStep;
                const isActive = index === activeStep;
                return (
                  <li key={item.short} className={`${isComplete ? 'is-complete' : ''} ${isActive ? 'is-active' : ''}`}>
                    <button
                      type="button"
                      onClick={() => index < activeStep && moveToStep(index)}
                      disabled={isSubmitting || index > activeStep}
                      aria-current={isActive ? 'step' : undefined}
                    >
                      <span className="mt-progress__marker">
                        {isComplete ? <Check aria-hidden="true" /> : index + 1}
                      </span>{' '}
                      <span>{item.short}</span>
                      {isComplete && <span className="sr-only">, completed</span>}
                    </button>
                  </li>
                );
              })}
            </ol>
          </header>

          <form
            key={formKey}
            ref={formRef}
            action="#"
            method="POST"
            encType="multipart/form-data"
            onSubmit={handleSubmit}
            onInput={(event) => event.target.setCustomValidity?.('')}
            noValidate
            aria-busy={isSubmitting}
          >
            <input type="hidden" name="intention_of_filling" value={DEMO_INTENTION} />
            <div className="mt-honeypot" aria-hidden="true">
              <label htmlFor="companyWebsite">Leave this field blank</label>
              <input
                type="text"
                id="companyWebsite"
                name="companyWebsite"
                tabIndex="-1"
                autoComplete="off"
              />
            </div>

            {/* Step 1: Contact Details */}
            <fieldset className="mt-step" data-form-step="0" hidden={activeStep !== 0} disabled={isSubmitting}>
              <legend className="sr-only">Your contact details</legend>
              <div className="mt-field-grid">
                <div className="mt-field mt-field--wide">
                  <label htmlFor="fullName">Full name <span>*</span></label>
                  <div className="mt-name-input">
                    <select id="salutation" name="salutation" defaultValue="Mr." aria-label="Salutation" autoComplete="honorific-prefix" required>
                      <option value="Mr.">Mr.</option>
                      <option value="Ms.">Ms.</option>
                      <option value="Mrs.">Mrs.</option>
                      <option value="Dr.">Dr.</option>
                    </select>
                    <input type="text" id="fullName" name="fullName" placeholder="Your full name" autoComplete="name" required />
                  </div>
                </div>

                <div className="mt-field mt-field--wide">
                  <label htmlFor="businessEmail">Business email <span>*</span></label>
                  <input type="email" id="businessEmail" name="businessEmail" placeholder="you@company.com" autoComplete="email" required />
                </div>

                <div className="mt-field">
                  <label htmlFor="jobRole">Your role <span>*</span></label>
                  <select id="jobRole" name="jobRole" autoComplete="organization-title" required defaultValue="">
                    <option value="" disabled>Select your role</option>
                    <option value="founder">Founder / CEO</option>
                    <option value="director">Director / VP</option>
                    <option value="manager">Manager</option>
                    <option value="consultant">Consultant</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mt-field">
                  <label htmlFor="country">Country <span>*</span></label>
                  <select id="country" name="country" autoComplete="country" value={country} onChange={handleCountryChange} required>
                    <option value="india">India</option>
                    <option value="usa">United States</option>
                    <option value="uae">United Arab Emirates</option>
                  </select>
                </div>

                <div className="mt-field mt-field--wide">
                  <label htmlFor="phoneNumber">Phone number <span>*</span></label>
                  <div className="mt-phone-input">
                    <span>{countryConfig.phoneCode}</span>
                    <input type="hidden" name="phoneCode" value={countryConfig.phoneCode} />
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={phoneNumber}
                      placeholder={countryConfig.phonePlaceholder}
                      onChange={handlePhoneInput}
                      minLength={countryConfig.phoneLength}
                      pattern={`[0-9]{${countryConfig.phoneLength}}`}
                      title={`Please enter ${countryConfig.phoneLength} digits.`}
                      autoComplete="tel-national"
                      inputMode="numeric"
                      required
                    />
                  </div>
                  <input type="hidden" name="mobileCode" value={countryConfig.phoneCode} />
                  <input type="hidden" name="mobileNumber" value={phoneNumber} />
                </div>
              </div>
            </fieldset>

            {/* Step 2: Company Details */}
            <fieldset className="mt-step" data-form-step="1" hidden={activeStep !== 1} disabled={isSubmitting}>
              <legend className="sr-only">Company details</legend>
              <div className="mt-field-grid">
                <div className="mt-field">
                  <label htmlFor="companyName">Company name <span>*</span></label>
                  <input type="text" id="companyName" name="companyName" placeholder="Your company" autoComplete="organization" required />
                </div>

                <div className="mt-field">
                  <label htmlFor="websiteUrl">Website <span>*</span></label>
                  <input
                    type="text"
                    id="websiteUrl"
                    name="websiteUrl"
                    placeholder="company.com"
                    autoComplete="url"
                    autoCapitalize="none"
                    autoCorrect="off"
                    inputMode="url"
                    required
                  />
                </div>

                <div className="mt-field">
                  <label htmlFor="industry">Industry <span>*</span></label>
                  <select id="industry" name="industry" required defaultValue="">
                    <option value="" disabled>Select your industry</option>
                    <option value="technology">Technology &amp; IT</option>
                    <option value="finance">Finance</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="manufacturing">Manufacturing</option>
                    <option value="retail">Retail</option>
                    <option value="professional_services">Professional services</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mt-field">
                  <label htmlFor="companySize">Company size <span>*</span></label>
                  <select id="companySize" name="companySize" required defaultValue="">
                    <option value="" disabled>Select team size</option>
                    <option value="1-10">1 to 10 employees</option>
                    <option value="11-50">11 to 50 employees</option>
                    <option value="51-200">51 to 200 employees</option>
                    <option value="201-500">201 to 500 employees</option>
                    <option value="500+">500+ employees</option>
                  </select>
                </div>

                <div className="mt-field mt-field--wide">
                  <label htmlFor="billingAddress">Registered / billing address <span>*</span></label>
                  <input type="text" id="billingAddress" name="billingAddress" placeholder="Street address" autoComplete="street-address" required />
                </div>

                <div className="mt-field">
                  <label htmlFor="city">City <span>*</span></label>
                  <input type="text" id="city" name="city" placeholder="City" autoComplete="address-level2" required />
                </div>

                <div className="mt-field">
                  <label htmlFor="state">State / province <span>*</span></label>
                  <input type="text" id="state" name="state" placeholder="State or province" autoComplete="address-level1" required />
                </div>

                <div className="mt-field">
                  <label htmlFor="zipCode">Postal code <span>*</span></label>
                  <input type="text" id="zipCode" name="zipCode" placeholder="Postal code" autoComplete="postal-code" minLength={4} required />
                </div>

                <div className="mt-field">
                  <label htmlFor="billingCurrency">Preferred currency <span>*</span></label>
                  <select id="billingCurrency" name="billingCurrency" value={currency} onChange={(event) => setCurrency(event.target.value)} required>
                    <option value="INR">INR (Indian Rupee)</option>
                    <option value="USD">USD (US Dollar)</option>
                    <option value="AED">AED (UAE Dirham)</option>
                  </select>
                </div>
              </div>
            </fieldset>

            {/* Step 3: Identity Verification */}
            <fieldset className="mt-step" data-form-step="2" hidden={activeStep !== 2} disabled={isSubmitting}>
              <legend className="sr-only">Identity verification</legend>
              <div className="mt-privacy-note">
                <span><Lock /></span>
                <div>
                  <strong>Your information stays private.</strong>
                  <p>Your document is used only for onboarding verification.</p>
                </div>
              </div>

              <div className="mt-field-grid">
                <div className="mt-field">
                  <label htmlFor="idType">Document type <span>*</span></label>
                  <select id="idType" name="idType" required value={idType} onChange={(event) => setIdType(event.target.value)}>
                    {countryConfig.idTypes.map((option) => (
                      <option key={option.value} value={option.value}>{option.text}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-field">
                  <label htmlFor="idNumber">Document number <span>*</span></label>
                  <input type="text" id="idNumber" name="idNumber" placeholder="Enter document number" autoComplete="off" required />
                </div>

                <div className="mt-field mt-field--wide">
                  <span id="idDocument-label" className="mt-field-heading">Identity document <span>*</span></span>
                  <div className={`mt-upload ${documentName ? 'has-file' : ''}`}>
                    <input
                      type="file"
                      id="idDocument"
                      name="idDocument"
                      aria-labelledby="idDocument-label"
                      aria-describedby="idDocument-help"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/jpeg"
                      onChange={handleDocumentChange}
                      required
                    />
                    <label htmlFor="idDocument">
                      <span className="mt-upload__icon">{documentName ? <Check /> : <UploadCloud />}</span>
                      <span className="mt-upload__copy">
                        <strong>{documentName || 'Choose a file to upload'}</strong>
                        <small id="idDocument-help">{documentName ? 'Click to replace this file' : 'PDF, DOC, DOCX or JPG · encrypted NDA onboarding'}</small>
                      </span>
                      <span className="mt-upload__action">Browse</span>
                    </label>
                  </div>
                </div>
              </div>
            </fieldset>

            <div className="mt-form__footer">
              {TURNSTILE_SITE_KEY && activeStep === STEPS.length - 1 && (
                <TurnstileWidget siteKey={TURNSTILE_SITE_KEY} />
              )}
              <div className="mt-message" aria-live="polite">
                {fieldError && <p role="alert">{fieldError}</p>}
              </div>

              <div className="mt-form__actions">
                {activeStep > 0 && (
                  <button type="button" className="mt-back-button" disabled={isSubmitting} onClick={() => moveToStep(activeStep - 1)}>
                    <ArrowLeft />
                    Back
                  </button>
                )}

                {activeStep < STEPS.length - 1 ? (
                  <button type="submit" className="mt-primary-button">
                    Continue
                    <ChevronRight />
                  </button>
                ) : (
                  <button type="submit" className="mt-primary-button" disabled={isSubmitting}>
                    {isSubmitting ? <span className="mt-spinner" aria-hidden="true" /> : null}
                    {isSubmitting ? 'Sending request…' : 'Request my demo'}
                    {!isSubmitting && <ChevronRight />}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
