import React, { useState } from 'react';
import { X, CheckCircle, User, Sparkles, Send } from 'lucide-react';
import { hallsOfResidence } from '../data/churchData';
import { submitForm } from '../lib/api';

export default function MinistryModal({ ministry, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    hall: '',
    level: 'Level 100',
    experience: '',
  });

  if (!ministry) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError('');
    try {
      await submitForm('connect', {
        name:     formData.name,
        email:    formData.email,
        phone:    formData.phone,
        hall:     formData.hall,
        level:    formData.level,
        // Store the ministry name + any experience note as the interest field
        interest: `Ministry: ${ministry.name}${formData.experience ? ` — ${formData.experience}` : ''}`,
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
    setFormData({ name: '', email: '', phone: '', hall: '', level: 'Level 100', experience: '' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white text-[#1C1518] w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-[#EDE5E8] relative max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#5A1630] to-[#7A1F3D] text-white p-6 relative flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 text-xs font-semibold text-white/90 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Campus Ministry</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold">{ministry.name}</h3>
          {ministry.subtitle && (
            <p className="text-sm text-[#F5E1E8] font-medium">{ministry.subtitle}</p>
          )}
        </div>

        {/* Scrollable body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Key facts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#FAF4F6] p-3.5 rounded-xl border border-[#F2DEE4] flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#7A1F3D] text-white flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#736369] font-medium">Department Status</p>
                <p className="text-sm font-semibold text-[#5A1630]">Open to All Students</p>
              </div>
            </div>

            <div className="bg-[#FAF4F6] p-3.5 rounded-xl border border-[#F2DEE4] flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#7A1F3D] text-white flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#736369] font-medium">Ministry Coordinator</p>
                <p className="text-sm font-semibold text-[#5A1630]">{ministry.leader}</p>
              </div>
            </div>
          </div>

          {/* Full description */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#7A1F3D] mb-2">
              About This Department
            </h4>
            <p className="text-sm text-[#4A3E43] leading-relaxed">
              {ministry.fullDesc || ministry.shortDesc}
            </p>
          </div>

          {/* Activities */}
          {ministry.activities && (
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#7A1F3D] mb-2">
                Core Activities &amp; Responsibilities
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {ministry.activities.map((act, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#382E32] bg-stone-50 p-2.5 rounded-lg border border-stone-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7A1F3D] mt-1.5 flex-shrink-0" />
                    <span>{act}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Join form */}
          <div className="pt-4 border-t border-[#EDE5E8]">
            <h4 className="text-base font-bold text-[#5A1630] mb-1">
              Interested in Serving with {ministry.name}?
            </h4>
            <p className="text-xs text-[#736369] mb-4">
              Fill in your details and the ministry lead will connect with you ahead of the next gathering.
            </p>

            {submitted ? (
              <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
                <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                <h5 className="font-bold text-emerald-900 text-sm">
                  Interest Registered Successfully!
                </h5>
                <p className="text-xs text-emerald-700">
                  Thank you, <strong>{formData.name || 'Friend'}</strong>.{' '}
                  {ministry.leader} will contact you via WhatsApp or phone before this week's meeting!
                </p>
                <button
                  onClick={handleReset}
                  className="mt-2 text-xs font-semibold text-emerald-800 hover:underline"
                >
                  Submit another response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A3E43] mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kwame Mensah"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-[#EDE5E8] focus:border-[#7A1F3D] focus:ring-1 focus:ring-[#7A1F3D] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4A3E43] mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 024 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-[#EDE5E8] focus:border-[#7A1F3D] focus:ring-1 focus:ring-[#7A1F3D] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3E43] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. kwame@st.ug.edu.gh"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-[#EDE5E8] focus:border-[#7A1F3D] focus:ring-1 focus:ring-[#7A1F3D] outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A3E43] mb-1">
                      Hall / Hostel
                    </label>
                    <select
                      value={formData.hall}
                      onChange={(e) => setFormData({ ...formData, hall: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-[#EDE5E8] focus:border-[#7A1F3D] outline-none bg-white"
                    >
                      <option value="">Select your hall</option>
                      {hallsOfResidence.map((h, i) => (
                        <option key={i} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#4A3E43] mb-1">
                      Academic Year
                    </label>
                    <select
                      value={formData.level}
                      onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-[#EDE5E8] focus:border-[#7A1F3D] outline-none bg-white"
                    >
                      <option value="Level 100">Level 100 (Fresher)</option>
                      <option value="Level 200">Level 200</option>
                      <option value="Level 300">Level 300</option>
                      <option value="Level 400">Level 400</option>
                      <option value="Postgraduate">Postgraduate</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4A3E43] mb-1">
                    Prior Experience / Notes (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Sang in high school choir, or beginner looking to learn"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-[#EDE5E8] focus:border-[#7A1F3D] outline-none"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-semibold text-red-600 bg-red-50 rounded-lg px-3 py-2">
                    {formError}
                  </p>
                )}

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-[#736369] hover:bg-stone-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#7A1F3D] hover:bg-[#5A1630] text-white shadow-md transition-all flex items-center gap-1.5 disabled:opacity-60"
                  >
                    {submitting ? (
                      <span>Submitting…</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Interest</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
