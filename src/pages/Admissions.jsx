import React, { useState } from 'react';
import { FileText, Calendar, CheckCircle2, DollarSign, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
const Admissions = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    class: 'Select Class',
    parentName: '',
    address: '',
    phone: '',
    email: '',
    gender: 'Select Gender'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.studentName || formData.class === 'Select Class' || formData.gender === 'Select Gender' || !formData.parentName || !formData.address || !formData.email || !formData.phone) {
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
          subject: `New Admission Enquiry for ${formData.studentName}`,
          from_name: "Mount Summer Website",
          "Student Name": formData.studentName,
          "Gender": formData.gender,
          "Admission for Class": formData.class,
          "Parent Name": formData.parentName,
          "Address": formData.address,
          "Phone Number": formData.phone,
          "Email Address": formData.email,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus('success');
        setFormData({ studentName: '', class: 'Select Class', gender: 'Select Gender', parentName: '', address: '', phone: '', email: '' });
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
    <div className="w-full overflow-hidden">
      <section className="bg-primary pt-24 pb-16 text-white text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Admissions</h1>
          <p className="text-lg text-slate-200 max-w-2xl mx-auto px-4">
            Join the Mount Summer family. Discover our admission process, requirements, and fee structure.
          </p>
        </motion.div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column: Process & Documents */}
            <div className="lg:col-span-2 space-y-16">
              
              {/* Process */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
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
                    <motion.div 
                      key={idx} 
                      className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active cursor-default"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.15, duration: 0.5 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-primary text-white font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
                        {item.step}
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm group-hover:shadow-md group-hover:border-primary/20 transition-all duration-300">
                        <h3 className="font-bold text-lg text-slate-900 mb-2">{item.title}</h3>
                        <p className="text-slate-600">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Documents Required */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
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
                      <motion.li 
                        key={idx} 
                        className="flex items-start gap-3 group"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" size={20} />
                        <span className="text-slate-700 group-hover:text-slate-900 transition-colors">{doc}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>

            </div>

            {/* Right Column: Enquiry Form & Fees */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Enquiry Form */}
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary"></div>
                <h3 className="text-2xl font-bold text-slate-900 font-heading mb-6">Admission Enquiry</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Student Details */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Student Name *</label>
                    <input 
                      type="text" 
                      name="studentName"
                      value={formData.studentName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" 
                      placeholder="Student Full Name" 
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Gender *</label>
                      <select 
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors bg-white"
                        required
                      >
                        <option disabled>Select Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                      </select>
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
                        <option>Pre-Nursery</option>
                        <option>Nursery</option>
                        <option>LKG</option>
                        <option>UKG</option>
                        <option>Class 1</option>
                        <option>Class 2</option>
                        <option>Class 3</option>
                        <option>Class 4</option>
                        <option>Class 5</option>
                        <option>Class 6</option>
                        <option>Class 7</option>
                        <option>Class 8</option>
                        <option>Class 9</option>
                        <option>Class 10</option>
                        <option>Class 11</option>
                        <option>Class 12</option>
                      </select>
                    </div>
                  </div>

                  {/* Divider for Parent Details */}
                  <div className="pt-4 pb-2">
                    <h4 className="text-[13px] font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">PARENT DETAILS</h4>
                  </div>

                  {/* Parent Details */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Parent's Name *</label>
                    <input 
                      type="text" 
                      name="parentName"
                      value={formData.parentName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" 
                      placeholder="Parent's Full Name" 
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Address *</label>
                    <input 
                      type="text" 
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" 
                      placeholder="Full Residential Address" 
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-colors" 
                        placeholder="+91 9876543210" 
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
                        placeholder="email@example.com" 
                        required
                      />
                    </div>
                  </div>

                  <motion.button 
                    type="submit" 
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary-dark transition-colors mt-6 shadow-md disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                  </motion.button>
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

            </motion.div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-50">
        <motion.div 
          className="container mx-auto px-4 max-w-4xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600 text-lg">Find answers to common questions about our admission process.</p>
          </div>
          <div className="space-y-4">
            {[
              { q: 'What is the minimum age for Nursery admission?', a: 'The minimum age for Nursery admission is 3 years as of March 31st of the academic year.' },
              { q: 'Is there a sibling discount?', a: 'Yes, we offer a 10% discount on the tuition fee for the younger sibling.' },
              { q: 'What are the school timings?', a: 'The school timings are from 8:00 AM to 2:00 PM for all classes.' },
              { q: 'Does the school provide transport facilities?', a: 'Yes, we have a fleet of school buses covering most parts of the city. Routes and charges are available at the transport desk.' },
              { q: 'When does the admission process begin?', a: 'The admission process typically begins in November for the upcoming academic session.' }
            ].map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-bold text-slate-900">{faq.q}</span>
                  <ChevronDown className={`text-secondary transition-transform duration-300 ${activeFaq === idx ? 'rotate-180' : ''}`} size={20} />
                </button>
                {activeFaq === idx && (
                  <div className="px-6 pb-4 text-slate-600">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Admissions;
