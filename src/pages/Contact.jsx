import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "0d14c6bc-42c1-45d7-a944-11a3df4b51a5",
          subject: `Contact Form: ${formData.subject} from ${formData.name}`,
          from_name: "Mount Summer Website",
          "Full Name": formData.name,
          "Email Address": formData.email,
          "Phone Number": formData.phone,
          "Subject": formData.subject,
          "Message": formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="w-full">
      <section className="bg-primary pt-24 pb-16 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Contact Us</h1>
        <p className="text-lg text-slate-200 max-w-2xl mx-auto px-4">
          We'd love to hear from you. Get in touch with us for admissions, queries, or feedback.
        </p>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Contact Info */}
            <div className="lg:w-1/3 space-y-8">
              <div>
                <h2 className="text-sm font-bold text-secondary uppercase tracking-widest mb-2">Get in Touch</h2>
                <h3 className="text-3xl font-bold text-slate-900 font-heading mb-6">Contact Information</h3>
                <p className="text-slate-600 mb-8">
                  Our administrative office is open during the school week to assist you with any inquiries.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4 items-start p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow group">
                  <div className="p-3 bg-white text-primary rounded-xl shadow-sm group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">School Address</h4>
                    <p className="text-slate-600 text-sm">Polo field road, K.M tank, Laheria Sarai, Darbhanga - 846001</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow group">
                  <div className="p-3 bg-white text-primary rounded-xl shadow-sm group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Phone Number</h4>
                    <p className="text-slate-600 text-sm">(+91) 9334391034</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow group">
                  <div className="p-3 bg-white text-primary rounded-xl shadow-sm group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Email Address</h4>
                    <a href="mailto:mountsummerconvent2012@gmail.com" className="text-slate-600 text-sm hover:text-primary transition-colors break-all">mountsummerconvent2012@gmail.com</a>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow group">
                  <div className="p-3 bg-white text-primary rounded-xl shadow-sm group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Working Hours</h4>
                    <p className="text-slate-600 text-sm">Mon - Sat: 8:00 AM - 3:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3">
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100 h-full">
                <h3 className="text-2xl font-bold text-slate-900 font-heading mb-6">Send us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" 
                        placeholder="Your Name" 
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" 
                        placeholder="your@email.com" 
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" 
                        placeholder="+91 1234567890" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Subject *</label>
                      <select 
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors appearance-none"
                        required
                      >
                        <option>General Inquiry</option>
                        <option>Admissions</option>
                        <option>Feedback</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Your Message *</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5" 
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors resize-none" 
                      placeholder="How can we help you?"
                      required
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="bg-primary text-white font-bold py-4 px-8 rounded-xl hover:bg-primary-dark transition-colors shadow-lg hover:shadow-xl w-full md:w-auto disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                  {submitStatus === 'success' && (
                    <div className="bg-emerald-50 text-emerald-600 p-3 rounded-lg text-sm font-bold text-center mt-4 border border-emerald-100">
                      Thank you! Your message has been sent successfully.
                    </div>
                  )}
                  {submitStatus === 'error' && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-bold text-center mt-4 border border-red-100">
                      Oops! Something went wrong. Please try again later.
                    </div>
                  )}
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Google Maps Integration */}
      <section className="h-96 w-full bg-slate-200 relative group cursor-pointer">
        <a 
          href="https://www.google.com/maps/dir/?api=1&destination=Mount+Summer+Convent+School,+H.O+:-+LalKothi+Polo+Field+Road,+K.M+Tank,+Infront+Of+Aadarsh+Madhya+Vidyalay,+Laheria+Sarai,+Darbhanga,+Bihar+846002"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-10 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-colors duration-300"
          aria-label="Get directions to Mount Summer Convent School"
        >
          <div className="bg-white/90 backdrop-blur-sm text-primary font-bold px-6 py-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0">
            <MapPin size={20} />
            Get Directions
          </div>
        </a>
        <iframe 
          src="https://maps.google.com/maps?q=Mount%20Summer%20Convent%20School,%20LalKothi%20Polo%20Field%20Road,%20K.M%20Tank,%20Laheria%20Sarai,%20Darbhanga,%20Bihar%20846002&t=&z=15&ie=UTF8&iwloc=&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Maps Location"
          className="pointer-events-none"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
