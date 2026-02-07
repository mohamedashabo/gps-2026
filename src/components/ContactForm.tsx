import { useState } from 'react';
import type { FormEvent } from 'react';
import { Send, Loader2, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  interest: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    interest: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const inputClasses = "w-full bg-gps-black border border-white/10 px-4 py-3 text-white placeholder:text-white/30 focus:border-gps-gold focus:outline-none transition-colors";
  const labelClasses = "block text-xs uppercase tracking-widest text-white/50 mb-2";
  const errorClasses = "text-red-400 text-xs mt-1";

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div 
          key="success"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 bg-gps-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-gps-gold" />
          </div>
          <h3 className="font-serif text-2xl text-gps-gold mb-4">Message Sent</h3>
          <p className="text-white/70">Thank you for reaching out. Our team will respond within 24-48 hours.</p>
        </motion.div>
      ) : (
        <motion.form 
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit} 
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className={labelClasses}>Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Smith"
                className={inputClasses}
                disabled={isSubmitting}
              />
              {errors.name && <p className={errorClasses}>{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className={labelClasses}>Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@company.com"
                className={inputClasses}
                disabled={isSubmitting}
              />
              {errors.email && <p className={errorClasses}>{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="phone" className={labelClasses}>Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className={inputClasses}
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label htmlFor="company" className={labelClasses}>Company</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Your Company"
                className={inputClasses}
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div>
            <label htmlFor="interest" className={labelClasses}>I'm Interested In</label>
            <select
              id="interest"
              name="interest"
              value={formData.interest}
              onChange={handleChange}
              className={inputClasses}
              disabled={isSubmitting}
            >
              <option value="">Select an option...</option>
              <option value="exhibiting">Exhibiting at GPS 2026</option>
              <option value="sponsorship">Sponsorship Opportunities</option>
              <option value="visiting">Attending as VIP Visitor</option>
              <option value="partnership">Partnership Inquiry</option>
              <option value="media">Media / Press</option>
              <option value="other">General Inquiry</option>
            </select>
          </div>

          <div>
            <label htmlFor="subject" className={labelClasses}>Subject</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="How can we help?"
              className={inputClasses}
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label htmlFor="message" className={labelClasses}>Message *</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              placeholder="Tell us about your interest in GPS 2026..."
              className={inputClasses}
              disabled={isSubmitting}
            />
            {errors.message && <p className={errorClasses}>{errors.message}</p>}
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-gps-gold text-black font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 w-full md:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
