'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    country: '',
    email: '',
    phone: '',
    productName: 'Deglet Nour Dates',
    quantity: '',
    message: '',
    _website: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const payload = {
        fullName: formData.fullName,
        company: formData.company,
        country: formData.country,
        email: formData.email,
        phone: formData.phone || undefined,
        productName: formData.productName,
        quantity: formData.quantity || undefined,
        message: formData.message,
        _website: formData._website,
      };

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        const fields = data?.error?.fields;
        if (fields && typeof fields === 'object') {
          setFieldErrors(fields);
        }
        throw new Error(data?.error?.message || 'Submission failed');
      }

      setSubmitted(true);
      setFormData({
        fullName: '',
        company: '',
        country: '',
        email: '',
        phone: '',
        productName: 'Deglet Nour Dates',
        quantity: '',
        message: '',
        _website: '',
      });
    } catch (error) {
      setSubmitError('Could not send your inquiry. Please check the highlighted fields and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFieldError = (field: string) => fieldErrors[field]?.[0];

  return (
    <div className="flex flex-col min-h-screen">
      {/* HEADER SECTION */}
      <section className="bg-[var(--ink)] text-[var(--cream)] py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <span className="text-[var(--terracotta)] text-[0.7rem] uppercase tracking-[3px] font-medium mb-3 block">
            B2B Inquiries
          </span>
          <h1 className="text-[clamp(2rem,5vw,3rem)] font-medium text-white mb-4">
            Request a Quote
          </h1>
          <p className="text-[var(--muted-dk)] text-lg max-w-2xl mx-auto">
            Ready to import premium Algerian produce? Get in touch with our commercial team for wholesale pricing and logistics details.
          </p>
        </div>
      </section>

      {/* FORM & INFO SECTION */}
      <section className="py-[80px] bg-white flex-grow">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Details */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-medium text-[var(--ink)] mb-4">Direct Contact</h2>
              <p className="text-[var(--muted)] leading-relaxed">
                Our sales representative responds to all inquiries within 24–48 hours.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-[var(--cream-bg)] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[var(--terracotta)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[var(--ink)] uppercase tracking-wider">Email Us</h4>
                  <a href="mailto:commercial@gmfoodexport.com" className="text-[var(--terracotta)] hover:underline font-medium">
                    commercial@gmfoodexport.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-[var(--cream-bg)] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[var(--green)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[var(--ink)] uppercase tracking-wider">WhatsApp & Phone</h4>
                  <a href="https://wa.me/213560435231" target="_blank" rel="noopener noreferrer" className="text-[var(--terracotta)] hover:underline font-medium">
                    +213 560 43 52 31
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-[var(--cream-bg)] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[var(--amber)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[var(--ink)] uppercase tracking-wider">Headquarters</h4>
                  <p className="text-[var(--muted)]">EURL GM FOOD — Algeria</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-[var(--cream-bg)] p-8 rounded-lg border border-[var(--line)]">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-[var(--green)] text-white rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h3 className="text-2xl font-medium text-[var(--ink)]">Quote Request Sent!</h3>
                <p className="text-[var(--muted)]">
                  Thank you for reaching out. Our export manager will review your specs and contact you shortly.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="btn-flat btn-dark mt-4 text-sm"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-xl font-medium text-[var(--ink)] mb-4">Send a Spec Inquiry</h3>

                <input
                  type="text"
                  value={formData._website}
                  onChange={(e) => setFormData({ ...formData, _website: e.target.value })}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[var(--ink)] mb-2">Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      minLength={2}
                      placeholder="e.g. Jean Dupont"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-md border border-[var(--line)] bg-white text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                    />
                    {getFieldError('fullName') && <p className="mt-1 text-xs text-red-600">{getFieldError('fullName')}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[var(--ink)] mb-2">Company Name *</label>
                    <input 
                      type="text" 
                      required 
                      minLength={2}
                      placeholder="e.g. EuroFood Import LLC"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-md border border-[var(--line)] bg-white text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                    />
                    {getFieldError('company') && <p className="mt-1 text-xs text-red-600">{getFieldError('company')}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[var(--ink)] mb-2">Country *</label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    placeholder="e.g. France"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-4 py-3 rounded-md border border-[var(--line)] bg-white text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                  />
                  {getFieldError('country') && <p className="mt-1 text-xs text-red-600">{getFieldError('country')}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[var(--ink)] mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      required 
                      placeholder="e.g. contact@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-md border border-[var(--line)] bg-white text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                    />
                    {getFieldError('email') && <p className="mt-1 text-xs text-red-600">{getFieldError('email')}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[var(--ink)] mb-2">Phone / WhatsApp</label>
                    <input 
                      type="tel" 
                      placeholder="+33 6 12 34 56 78"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-md border border-[var(--line)] bg-white text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[var(--ink)] mb-2">Products of Interest *</label>
                  <select
                    value={formData.productName}
                    onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                    className="w-full px-4 py-3 rounded-md border border-[var(--line)] bg-white text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                  >
                    <option>Deglet Nour Dates</option>
                    <option>Extra Virgin Olive Oil</option>
                    <option>Traditional Couscous</option>
                    <option>Multiple Products / Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[var(--ink)] mb-2">Estimated Quantity</label>
                  <input
                    type="text"
                    placeholder="e.g. 1x 20ft container"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full px-4 py-3 rounded-md border border-[var(--line)] bg-white text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-[var(--ink)] mb-2">Inquiry Details *</label>
                  <textarea 
                    required 
                    minLength={10}
                    rows={4}
                    placeholder="Please specify estimated quantity (MOQ), preferred packaging, destination port, or Incoterms (FOB/CIF)."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-md border border-[var(--line)] bg-white text-[var(--ink)] focus:outline-none focus:border-[var(--terracotta)]"
                  ></textarea>
                  {getFieldError('message') && <p className="mt-1 text-xs text-red-600">{getFieldError('message')}</p>}
                </div>

                {submitError && <p className="text-sm text-red-600">{submitError}</p>}

                <button type="submit" disabled={isSubmitting} className="w-full btn-flat btn-primary text-base py-3 disabled:opacity-70">
                  {isSubmitting ? 'Submitting...' : 'Submit Quote Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}