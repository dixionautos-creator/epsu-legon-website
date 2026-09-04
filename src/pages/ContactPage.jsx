import React, { useState } from 'react';
import { 
  MapPin, Mail, Phone, Clock, Send, CheckCircle2, 
  MessageSquare, ChevronDown, ChevronUp, Compass, Sparkles 
} from 'lucide-react';
import { churchInfo, faqs } from '../data/churchData';
import { submitForm } from '../lib/api';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = 'Please provide a valid email address.';
    if (!formData.message.trim()) errs.message = 'Please type your message.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);

    try {
      await submitForm('contact', formData);
      setSubmitted(true);
    } catch (err) {
      setErrors({ message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-16 sm:space-y-20 pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-r from-[#5A1630] via-[#7A1F3D] to-[#3D0B1C] text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wide text-white mb-4 border border-white/20">
            <MapPin className="w-3.5 h-3.5" />
            <span>Connect & Find Us</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Contact EPSU Legon
          </h1>
          <p className="text-base sm:text-xl text-[#F5E1E8] max-w-2xl mx-auto font-medium">
            We are always thrilled to hear from students, alumni, and friends across Legon campus.
          </p>
        </div>
      </section>

      {/* Main Grid: Details + Contact Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#7A1F3D]">Get In Touch</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#5A1630] mt-1 mb-3">
                EPSU Legon
              </h2>
              <p className="text-xs sm:text-sm text-[#524449] leading-relaxed">
                Whether you have questions regarding our meeting venues, need prayer, or want to connect with your hall fellowship representative, feel free to reach out.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white border border-[#F2DEE4] shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FAF4F6] text-[#7A1F3D] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#736369]">Meeting Location</h4>
                  <p className="text-sm font-bold text-[#1C1518] mt-0.5">{churchInfo.contact.venue}</p>
                  <p className="text-xs text-[#736369] mt-0.5">University of Ghana, Legon Campus, Accra</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#F2DEE4] shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FAF4F6] text-[#7A1F3D] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#736369]">Weekly Schedule</h4>
                  <p className="text-xs sm:text-sm font-bold text-[#1C1518] mt-0.5">
                    Mondays 8:00 PM • House of Prayer (Sarbah Field / Athletic Oval)
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#1C1518] mt-0.5">
                    Thursdays 8:00 PM – 9:30 PM • Midweek (SRC Union Building / Jean Nelson TV Room)
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#7A1F3D] mt-0.5">
                    Sundays 10:30 AM • Sunday Worship Gathering (Sarbah Chapel)
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#F2DEE4] shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FAF4F6] text-[#7A1F3D] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#736369]">Email Us</h4>
                  <a href={`mailto:${churchInfo.contact.email}`} className="text-sm font-bold text-[#7A1F3D] hover:underline block mt-0.5">
                    {churchInfo.contact.email}
                  </a>
                  <span className="text-xs text-[#736369]">{churchInfo.contact.backupEmail}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#F2DEE4] shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FAF4F6] text-[#7A1F3D] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#736369]">Phone / WhatsApp</h4>
                  <p className="text-sm font-bold text-[#1C1518] mt-0.5">{churchInfo.contact.phone}</p>
                  <p className="text-xs text-[#736369] mt-0.5">Available for student calls & WhatsApp queries</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#F2DEE4] shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FAF4F6] text-[#7A1F3D] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#736369]">Social Handles</h4>
                  <p className="text-sm font-bold text-[#7A1F3D] mt-0.5">{churchInfo.contact.socialHandle}</p>
                  <p className="text-xs text-[#736369] mt-0.5">Instagram, YouTube, Twitter / X, TikTok</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#F2DEE4] shadow-md">
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#5A1630]">
                  Send Us a Message
                </h3>
                <p className="text-xs sm:text-sm text-[#736369] mt-1">
                  Have a question or looking to fellowship? We typically respond within 24 hours.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 bg-[#FAF4F6] border border-[#F2DEE4] rounded-2xl text-center space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#7A1F3D] text-white flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h4 className="text-xl font-bold text-[#5A1630]">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs sm:text-sm text-[#4A3E43] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.name}</strong>. Your note has been delivered to the EPSU Legon executive secretariat. We look forward to meeting you!
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setErrors({});
                      setFormData({ name: '', email: '', phone: '', message: '' });
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#7A1F3D] hover:bg-[#5A1630] text-white text-xs font-bold shadow transition-all"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-[#4A3E43] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="e.g. Samuel Adjei"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-xs sm:text-sm outline-none transition-colors ${
                        errors.name ? 'border-red-500 bg-red-50/50' : 'border-[#EDE5E8] focus:border-[#7A1F3D] focus:ring-1 focus:ring-[#7A1F3D]'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-600 mt-1 font-medium">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-[#4A3E43] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="e.g. samuel@st.ug.edu.gh"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-xs sm:text-sm outline-none transition-colors ${
                          errors.email ? 'border-red-500 bg-red-50/50' : 'border-[#EDE5E8] focus:border-[#7A1F3D] focus:ring-1 focus:ring-[#7A1F3D]'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-red-600 mt-1 font-medium">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold text-[#4A3E43] mb-1.5">
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="e.g. 024 123 4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[#EDE5E8] text-xs sm:text-sm outline-none focus:border-[#7A1F3D] focus:ring-1 focus:ring-[#7A1F3D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-[#4A3E43] mb-1.5">
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Write your question, hall inquiry, or prayer request here..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-xs sm:text-sm outline-none transition-colors ${
                        errors.message ? 'border-red-500 bg-red-50/50' : 'border-[#EDE5E8] focus:border-[#7A1F3D] focus:ring-1 focus:ring-[#7A1F3D]'
                      }`}
                    />
                    {errors.message && <p className="text-xs text-red-600 mt-1 font-medium">{errors.message}</p>}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#7A1F3D] hover:bg-[#5A1630] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <span>Sending message...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Campus Direction Guide & Hall FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF4F6] border border-[#F2DEE4] text-xs font-bold text-[#7A1F3D] mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Campus Orientation</span>
          </div>
          <h3 className="text-2xl font-extrabold text-[#5A1630]">
            Frequently Asked Questions by Students
          </h3>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div 
                key={index} 
                className="bg-white rounded-2xl border border-[#F2DEE4] overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#5A1630] hover:text-[#7A1F3D] transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span>{faq.question}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 flex-shrink-0 text-[#7A1F3D]" /> : <ChevronDown className="w-4 h-4 flex-shrink-0 text-[#736369]" />}
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${index}`}
                    className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-[#524449] leading-relaxed border-t border-stone-100 pt-3"
                  >                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
