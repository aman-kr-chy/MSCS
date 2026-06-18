import React, { useState } from 'react';
import { FileText, Calendar, CheckCircle2, DollarSign } from 'lucide-react';

const Admissions = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    phone: '',
    class: 'Select Class'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.class === 'Select Class' || !formData.parentName || !formData.email || !formData.phone) {
      alert("Please fill in all the required fields.");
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
          subject: `New Admission Enquiry from ${formData.parentName}`,
          from_name: "Mount Summer Website",
          "Parent Name": formData.parentName,
          "Email Address": formData.email,
          "Phone Number": formData.phone,
          "Admission for Class": formData.class,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus('success');
        setFormData({ parentName: '', email: '', phone: '', class: 'Select Class' });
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
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Admissions</h1>
        <p className="text-lg text-slate-200 max-w-2xl mx-auto px-4">
          Join the Mount Summer family. Discover our admission process, requirements, and fee structure.
        </p>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column: Process & Documents */}
            <div className="lg:col-span-2 space-y-16">
              
              {/* Process */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-secondary/20 text-secondary-dark rounded-xl">
                    <Calendar size={28} />
                  </div>
                  <h2 className="text-3xl font-bold font-heading text-slate-900">Admission Process</h2>
                </div>
                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                  {[
                    { step: '01', title: 'Registration', desc: 'Fill out the online enquiry form or visit the school office to register your child.' },
                    { step: '02', title: 'Interaction/Test', desc: 'An informal interaction for Pre-Primary and a basic assessment test for higher classes.' },
                    { step: '03', title: 'Document Verification', desc: 'Submit the required documents for verification after selection.' },
                    { step: '04', title: 'Fee Payment', desc: 'Complete the admission process by paying the admission fees.' }
                  ].map((item, idx) => (
                    <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                        {item.step}
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <h3 className="font-bold text-lg text-slate-900 mb-2">{item.title}</h3>
                        <p className="text-slate-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Documents Required */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-secondary/20 text-secondary-dark rounded-xl">
                    <FileText size={28} />
                  </div>
                  <h2 className="text-3xl font-bold font-heading text-slate-900">Required Documents</h2>
                </div>
                <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'Birth Certificate (Original & Photocopy)',
                      'Aadhar Card of Student and Parents',
                      'Transfer Certificate (for Class 2 & above)',
                      'Previous Year Report Card',
                      '4 Passport Size Photographs of Student',
                      '2 Passport Size Photographs of Parents',
                      'Medical Fitness Certificate',
                      'Proof of Residence'
                    ].map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={20} />
                        <span className="text-slate-700">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>

            {/* Right Column: Enquiry Form & Fees */}
            <div className="space-y-8">
              {/* Enquiry Form */}
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary"></div>
                <h3 className="text-2xl font-bold text-slate-900 font-heading mb-6">Admission Enquiry</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Parent's Name *</label>
                    <input 
                      type="text" 
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" 
                      placeholder="John Doe" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" 
                      placeholder="john@example.com" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" 
                      placeholder="+1 234 567 890" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Admission for Class *</label>
                    <select 
                      name="class"
                      value={formData.class}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors bg-white"
                      required
                    >
                      <option disabled>Select Class</option>
                      <option>Nursery</option>
                      <option>LKG / UKG</option>
                      <option>Class 1 - 5</option>
                      <option>Class 6 - 8</option>
                      <option>Class 9 - 10</option>
                      <option>Class 11 - 12</option>
                    </select>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary-dark transition-colors mt-4 shadow-md disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                  </button>
                  {submitStatus === 'success' && (
                    <div className="bg-emerald-50 text-emerald-600 p-3 rounded-lg text-sm font-bold text-center mt-4 border border-emerald-100">
                      Thank you! Your enquiry has been sent successfully.
                    </div>
                  )}
                  {submitStatus === 'error' && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-bold text-center mt-4 border border-red-100">
                      Oops! Something went wrong. Please try again later.
                    </div>
                  )}
                </form>
              </div>

              {/* Fee Information Note */}
              <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                <div className="flex items-center gap-3 mb-3">
                  <DollarSign className="text-primary" size={24} />
                  <h3 className="font-bold text-lg text-slate-900">Fee Structure</h3>
                </div>
                <p className="text-slate-600 text-sm mb-4">
                  Our fee structure is transparent and highly competitive, ensuring quality education is accessible.
                </p>
                <button 
                  onClick={() => alert('Coming soon')}
                  className="text-primary font-bold text-sm hover:underline flex items-center gap-1"
                >
                  Download Fee Structure PDF
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
