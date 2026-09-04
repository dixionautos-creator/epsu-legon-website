import React, { useState } from 'react';
import { X, CheckCircle2, MessageSquare, Sparkles, Send, MapPin, Users, HeartHandshake } from 'lucide-react';
import { hallsOfResidence, churchInfo } from '../data/churchData';
import { submitForm } from '../lib/api';

export default function GetConnectedModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    hall: '',
    level: 'Level 100',
    interest: 'hall-cell',
    prayerRequest: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError('');
    try {
      await submitForm('connect', {
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        hall: formData.hall,
        level: formData.level,
        interest: formData.interest,
        prayerRequest: formData.prayerRequest,
      });
      setSubmitted(true);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormError('');
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      hall: '',
      level: 'Level 100',
      interest: 'hall-cell',
      prayerRequest: ''
    });
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white text-[#1C1518] w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl border border-[#EDE5E8] relative max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Banner */}
        <div className="bg-gradient-to-r from-[#5A1630] via-[#7A1F3D] to-[#96294D] text-white p-6 sm:p-7 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/15"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wide mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Campus Fellowship Connection</span>
          </div>
          
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Get Connected with EPSU Legon
          </h3>
          <p className="text-xs sm:text-sm text-[#F5E1E8] mt-1 font-medium">
            "One in Christ • At peace with all" — You are warmly welcome here.
          </p>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-7 overflow-y-auto flex-1">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-[#5A1630]">
                Woezor, {formData.fullName || 'Beloved'}!
              </h4>
              <p className="text-sm text-[#4A3E43] max-w-md mx-auto leading-relaxed">
                Thank you for reaching out to EPSU Legon. Our Student Welfare & Fellowship lead for <strong>{formData.hall || 'your campus hall'}</strong> has received your details and will connect with you via WhatsApp or phone.
              </p>
              
              <div className="p-4 bg-[#FAF4F6] rounded-xl border border-[#F2DEE4] text-left text-xs space-y-2 max-w-md mx-auto">
                <p className="font-semibold text-[#5A1630] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#7A1F3D]" />
                  What happens next?
                </p>
                <p className="text-[#5A1630]">
                  • You'll receive a warm welcome message from your hall fellowship coordinator.
                </p>
                <p className="text-[#5A1630]">
                  • Join us <strong>Mondays at 8:00 PM</strong> for <strong>House of Prayer</strong> (Sarbah Field / Athletic Oval) and <strong>Thursdays at 8:00 PM</strong> for <strong>Midweek</strong> (SRC Union / Jean Nelson TV Room).
                </p>
                <p className="text-[#5A1630]">
                  • Gather with us every <strong>Sunday at 10:30 AM</strong> at <strong>Sarbah Chapel (Mensah Sarbah Hall)</strong>!
                </p>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={churchInfo.contact.socialLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-all shadow flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Join EPSU WhatsApp Community
                </a>
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-xs font-semibold text-[#4A3E43] transition-colors"
                >
                  Submit Another Connection
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs sm:text-sm text-[#4A3E43]">
                Whether you're a fresher looking for Christian friends, an international student, or a continuing student wanting to grow spiritually, we're excited to walk this university journey with you!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="gc-name" className="block text-xs font-bold text-[#4A3E43] mb-1">
                    Full Name *
                  </label>
                  <input
                    id="gc-name"
                    type="text"
                    required
                    placeholder="e.g. Samuel Osei"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-[#EDE5E8] focus:border-[#7A1F3D] focus:ring-1 focus:ring-[#7A1F3D] outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="gc-phone" className="block text-xs font-bold text-[#4A3E43] mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="gc-phone"
                    type="tel"
                    required
                    placeholder="e.g. 024 123 4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-[#EDE5E8] focus:border-[#7A1F3D] focus:ring-1 focus:ring-[#7A1F3D] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="gc-email" className="block text-xs font-bold text-[#4A3E43] mb-1">
                    Email Address *
                  </label>
                  <input
                    id="gc-email"
                    type="email"
                    required
                    placeholder="e.g. student@st.ug.edu.gh"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-[#EDE5E8] focus:border-[#7A1F3D] focus:ring-1 focus:ring-[#7A1F3D] outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="gc-level" className="block text-xs font-bold text-[#4A3E43] mb-1">
                    Academic Year
                  </label>
                  <select
                    id="gc-level"
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-[#EDE5E8] focus:border-[#7A1F3D] outline-none bg-white"
                  >
                    <option value="Level 100">Level 100 (Freshman)</option>
                    <option value="Level 200">Level 200 (Sophomore)</option>
                    <option value="Level 300">Level 300 (Junior)</option>
                    <option value="Level 400">Level 400 (Senior)</option>
                    <option value="Postgraduate">Postgraduate / Masters</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="gc-hall" className="block text-xs font-bold text-[#4A3E43] mb-1">
                  Hall of Residence or Hostel *
                </label>
                <select
                  id="gc-hall"
                  required
                  value={formData.hall}
                  onChange={(e) => setFormData({ ...formData, hall: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-[#EDE5E8] focus:border-[#7A1F3D] outline-none bg-white"
                >
                  <option value="">-- Choose your Legon Hall or Hostel --</option>
                  {hallsOfResidence.map((hall, idx) => (
                    <option key={idx} value={hall}>{hall}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3E43] mb-1">
                  How would you like to connect?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <label className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${formData.interest === 'hall-cell' ? 'bg-[#FAF4F6] border-[#7A1F3D] text-[#5A1630] font-semibold' : 'border-stone-200 text-stone-700'}`}>
                    <input
                      type="radio"
                      name="interest"
                      value="hall-cell"
                      checked={formData.interest === 'hall-cell'}
                      onChange={() => setFormData({ ...formData, interest: 'hall-cell' })}
                      className="accent-[#7A1F3D]"
                    />
                    <span>Join a Hall Bible Study Cell</span>
                  </label>

                  <label className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${formData.interest === 'ministry' ? 'bg-[#FAF4F6] border-[#7A1F3D] text-[#5A1630] font-semibold' : 'border-stone-200 text-stone-700'}`}>
                    <input
                      type="radio"
                      name="interest"
                      value="ministry"
                      checked={formData.interest === 'ministry'}
                      onChange={() => setFormData({ ...formData, interest: 'ministry' })}
                      className="accent-[#7A1F3D]"
                    />
                    <span>Serve in a Ministry / Choir</span>
                  </label>

                  <label className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${formData.interest === 'first-time' ? 'bg-[#FAF4F6] border-[#7A1F3D] text-[#5A1630] font-semibold' : 'border-stone-200 text-stone-700'}`}>
                    <input
                      type="radio"
                      name="interest"
                      value="first-time"
                      checked={formData.interest === 'first-time'}
                      onChange={() => setFormData({ ...formData, interest: 'first-time' })}
                      className="accent-[#7A1F3D]"
                    />
                    <span>First-time Campus Visitor</span>
                  </label>

                  <label className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${formData.interest === 'pastoral' ? 'bg-[#FAF4F6] border-[#7A1F3D] text-[#5A1630] font-semibold' : 'border-stone-200 text-stone-700'}`}>
                    <input
                      type="radio"
                      name="interest"
                      value="pastoral"
                      checked={formData.interest === 'pastoral'}
                      onChange={() => setFormData({ ...formData, interest: 'pastoral' })}
                      className="accent-[#7A1F3D]"
                    />
                    <span>Pastoral Guidance / Prayer</span>
                  </label>
                </div>
              </div>

              <div>
                <label htmlFor="gc-prayer" className="block text-xs font-bold text-[#4A3E43] mb-1">
                  Prayer Request or Question (Optional)
                </label>
                <textarea
                  id="gc-prayer"
                  rows={2}
                  placeholder="Anything specific we can uphold in prayer with you?"
                  value={formData.prayerRequest}
                  onChange={(e) => setFormData({ ...formData, prayerRequest: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-[#EDE5E8] focus:border-[#7A1F3D] outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <p className="text-[11px] text-[#736369]">
                  We protect your privacy. No spam.
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#736369] hover:bg-stone-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#7A1F3D] hover:bg-[#5A1630] text-white shadow-md hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-60"
                  >
                    {submitting ? (
                      <span>Submitting…</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Get Connected</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              {formError && (
                <p className="text-xs font-semibold text-red-600 bg-red-50 rounded-lg px-3 py-2">{formError}</p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
