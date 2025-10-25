import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Button, Input, Select, Textarea } from '../components/ui';
import { contactFormSchema, type ContactFormSchema } from '../utils/contactValidation';
import { companySizeOptions, supplierCountOptions } from '../types/contact';
import { trackFormSubmission, trackCTAClick, trackEmailClick } from '../utils/analytics';
import { useSectionTracking } from '../hooks/useSectionTracking';

export const Contact = () => {
  const sectionRef = useSectionTracking('Contact');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormSchema) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // EmailJS configuration
      // Note: You'll need to set up EmailJS account and add these environment variables
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

      const templateParams = {
        from_name: data.fullName,
        from_email: data.email,
        company_name: data.companyName,
        company_size: data.companySize,
        supplier_count: data.supplierCount,
        message: data.message || 'No additional message provided',
        to_email: 'info@lumaralabs.eu',
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setIsSuccess(true);
      trackFormSubmission('Contact Form', true);
      reset();
    } catch (error) {
      console.error('Form submission error:', error);
      trackFormSubmission('Contact Form', false);
      setSubmitError('Failed to send message. Please try again or email us directly at info@lumaralabs.eu');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <section
        id="contact"
        className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 to-primary-700 px-4 py-20"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-12 border-2 border-white/20">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <svg
                className="w-12 h-12 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </motion.div>
            <h2 className="text-4xl font-bold text-white mb-4">Thank You!</h2>
            <p className="text-xl text-primary-100 mb-6">
              We've received your request for early access to Supplier IQ.
            </p>
            <p className="text-lg text-primary-200 mb-8">
              Our team will be in touch within 24 hours to schedule your personalized demo and
              discuss how we can help make supplier failures predictable and preventable for your
              organization.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                trackCTAClick('Send Another Message', 'Contact Success');
                setIsSuccess(false);
              }}
              className="mx-auto"
            >
              Send Another Message
            </Button>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 to-primary-700 px-4 py-20"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              Get Early Access to Supplier IQ
            </h2>
            <p className="text-lg sm:text-xl text-primary-100 mb-6 sm:mb-8">
              Join forward-thinking manufacturers who are making supplier failures predictable and
              preventable.
            </p>

            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-1">Fast Setup</h3>
                  <p className="text-sm sm:text-base text-primary-200">
                    Simple CSV upload. No IT integration required. Days to deploy, not months.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-1">Predictive Intelligence</h3>
                  <p className="text-sm sm:text-base text-primary-200">
                    30-90 day advance warning of supplier failures with AI-powered risk analysis.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-white mb-1">Direct Contact</h3>
                  <p className="text-sm sm:text-base text-primary-200">
                    Email us directly at{' '}
                    <a
                      href="mailto:info@lumaralabs.eu"
                      className="underline hover:text-white transition-colors break-all"
                      onClick={() => trackEmailClick('Contact Section')}
                    >
                      info@lumaralabs.eu
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border-2 border-white/20"
            >
              <div className="space-y-4 sm:space-y-6">
                <Input
                  label="Full Name"
                  placeholder="John Smith"
                  error={errors.fullName?.message}
                  required
                  {...register('fullName')}
                />

                <Input
                  label="Email"
                  type="email"
                  placeholder="john@company.com"
                  error={errors.email?.message}
                  required
                  {...register('email')}
                />

                <Input
                  label="Company Name"
                  placeholder="Acme Manufacturing"
                  error={errors.companyName?.message}
                  required
                  {...register('companyName')}
                />

                <Select
                  label="Company Size"
                  options={companySizeOptions}
                  placeholder="Select company size"
                  error={errors.companySize?.message}
                  required
                  {...register('companySize')}
                />

                <Select
                  label="Number of Suppliers"
                  options={supplierCountOptions}
                  placeholder="Select supplier count"
                  error={errors.supplierCount?.message}
                  required
                  {...register('supplierCount')}
                />

                <Textarea
                  label="Message (Optional)"
                  placeholder="Tell us about your supplier risk challenges..."
                  rows={4}
                  error={errors.message?.message}
                  {...register('message')}
                />

                {submitError && (
                  <div className="bg-red-500/20 border-2 border-red-400 rounded-lg p-4">
                    <p className="text-red-200 text-sm flex items-center gap-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {submitError}
                    </p>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="secondary"
                  size="lg"
                  fullWidth
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    'Request Demo'
                  )}
                </Button>

                <p className="text-sm text-primary-200 text-center">
                  We'll respond within 24 hours to schedule your personalized demo
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
