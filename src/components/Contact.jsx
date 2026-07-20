import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { Linkedin } from './Icons';
import confetti from 'canvas-confetti';

const Contact = () => {
  const formRef = useRef();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#a855f7', '#6366f1', '#ec4899'],
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          access_key: '1515336a-abb2-4c3f-8226-2f0657380943',
          name: formState.name,
          email: formState.email,
          subject: formState.subject,
          message: formState.message,
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setIsSending(false);
        setShowSuccess(true);
        triggerConfetti();
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        setIsSending(false);
        alert(result.message || 'Failed to submit form to Web3Forms.');
      }
    } catch (error) {
      console.error('Web3Forms Submit Error:', error);
      setIsSending(false);
      alert('An error occurred while sending the message. Please check your network connection.');
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background Blurs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-zinc-800/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-zinc-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold font-display text-white mb-3"
          >
            Get In Touch
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-white mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          {/* Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 text-left"
          >
            <div className="glass-panel p-8 rounded-3xl border border-white/5 shadow-xl shadow-black/40 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold font-display text-white mb-6">
                  Contact Information
                </h3>
                <p className="text-zinc-500 text-sm mb-8 leading-relaxed font-sans">
                  Feel free to reach out for internship opportunities, collaborations, or simply to connect! I will get back to you as soon as possible.
                </p>

                {/* Details List */}
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Email</p>
                      <a href="mailto:narkisbanu402@gmail.com" className="text-sm font-bold text-white hover:text-zinc-300 transition-colors duration-300 cursor-none">
                        narkisbanu402@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Phone</p>
                      <a href="tel:+919944841527" className="text-sm font-bold text-white hover:text-zinc-300 transition-colors duration-300 cursor-none">
                        +91 9944841527
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Location</p>
                      <p className="text-sm font-bold text-white leading-relaxed font-display">
                        80A/2 Kadhar Hussain Street,<br />Gingee Road, Tindivanam,<br />Tamil Nadu, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* LinkedIn Row */}
              <div className="border-t border-white/5 pt-8 mt-8 flex items-center gap-4">
                <a
                  href="https://www.linkedin.com/in/narkis-banu16/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full bg-white hover:bg-zinc-200 text-black flex items-center justify-center shadow-lg shadow-white/5 hover:shadow-xl hover:shadow-white/10 transition-all duration-300 cursor-none"
                >
                  <Linkedin size={20} />
                </a>
                <span className="text-sm font-bold text-white font-display">
                  Let's Connect on LinkedIn
                </span>
              </div>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-left"
          >
            <div className="glass-panel p-8 md:p-10 rounded-3xl border border-white/5 shadow-xl shadow-black/40">
              <form ref={formRef} onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs font-bold text-white uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="px-4 py-3 bg-white/5 border border-white/10 text-white focus:border-white focus:bg-white/10 rounded-xl text-sm font-sans focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-white/20 cursor-none"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-bold text-white uppercase tracking-wider">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="px-4 py-3 bg-white/5 border border-white/10 text-white focus:border-white focus:bg-white/10 rounded-xl text-sm font-sans focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-white/20 cursor-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-xs font-bold text-white uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formState.subject}
                    onChange={handleInputChange}
                    placeholder="Internship Inquiry / Project Collaboration"
                    className="px-4 py-3 bg-white/5 border border-white/10 text-white focus:border-white focus:bg-white/10 rounded-xl text-sm font-sans focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-white/20 cursor-none"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-bold text-white uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formState.message}
                    onChange={handleInputChange}
                    placeholder="Write your message here..."
                    className="px-4 py-3 bg-white/5 border border-white/10 text-white focus:border-white focus:bg-white/10 rounded-xl text-sm font-sans focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-white/20 resize-none cursor-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-4 bg-white hover:bg-zinc-200 text-black font-bold rounded-xl shadow-lg shadow-white/5 hover:shadow-xl hover:shadow-white/10 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-75 disabled:cursor-not-allowed cursor-none"
                >
                  {isSending ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Success Modal Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-indigo-950/40 backdrop-blur-md z-[100] flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white p-8 rounded-3xl shadow-2xl border border-purple-100 max-w-sm w-full text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-purple-500 via-pink-400 to-indigo-500" />
              <div className="w-16 h-16 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto mb-5 border border-green-100 shadow-sm">
                <CheckCircle2 size={32} />
              </div>
              <h4 className="text-2xl font-bold font-display text-indigo-950 mb-2">
                Message Sent!
              </h4>
              <p className="text-gray-500 text-sm leading-relaxed font-sans mb-6">
                Thank you for reaching out, S. Narkis Banu has received your message and will respond shortly!
              </p>
              <button
                onClick={() => setShowSuccess(false)}
                className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl shadow-md shadow-purple-500/10 transition-colors duration-300"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
