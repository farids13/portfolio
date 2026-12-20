'use client';

import React, { useState } from 'react';

import Logger from '@/app/(main)/_utils/logger';
import { profile } from '@/data/portfolio';
import { useI18n } from '@/hooks/useI18n';

export default function ContactForm() {
  const { locale } = useI18n();
  const isId = locale === 'id';
  const waNumber = profile.phone.replace(/\D/g, '');
  const waHref = `https://wa.me/${waNumber}`;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string | null }>({ type: null, message: null });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      Logger.error(
        'Contact form email unavailable: NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is not configured',
        undefined,
        undefined,
        { component: 'ContactForm', channel: 'email' },
      );
      setStatus({
        type: 'error',
        message: isId
          ? 'Mohon maaf, layanan pengiriman email saat ini belum tersedia. Silakan hubungi saya melalui WhatsApp.'
          : 'Email messaging is currently unavailable. Please contact me via WhatsApp. Thank you for your understanding.',
      });
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        type: 'error',
        message: isId
          ? 'Mohon lengkapi nama, alamat email, dan pesan Anda.'
          : 'Please complete your name, email address, and message.',
      });
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus({
        type: 'error',
        message: isId
          ? 'Format alamat email belum valid. Mohon periksa kembali.'
          : 'Please enter a valid email address.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: null });

    const formDataObj = new FormData();
    formDataObj.append('access_key', accessKey);
    formDataObj.append('subject', 'Pesan Baru dari Website Portofolio Saya');
    formDataObj.append('from_name', formData.name.trim());
    formDataObj.append('reply_to', formData.email.trim());
    formDataObj.append('name', formData.name.trim());
    formDataObj.append('email', formData.email.trim());
    formDataObj.append('message', formData.message.trim());

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formDataObj,
      });

      const data = await response.json();

      if (data.success) {
        setStatus({
          type: 'success',
          message: isId
            ? 'Terima kasih, pesan Anda telah berhasil dikirim.'
            : 'Thank you, your message has been sent successfully.',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(data.message || 'Failed to send message');
      }
    } catch (error) {
      Logger.error(
        'Contact form email submission failed',
        error,
        undefined,
        { component: 'ContactForm', channel: 'email' },
      );
      setStatus({
        type: 'error',
        message: isId
          ? 'Mohon maaf, pesan belum dapat dikirim saat ini. Silakan coba lagi atau hubungi melalui WhatsApp.'
          : 'Unable to send your message at the moment. Please try again or reach out via WhatsApp.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppSend = () => {
    const trimmedMessage = formData.message.trim();
    if (!trimmedMessage) {
      setStatus({
        type: 'error',
        message: isId
          ? 'Pesan wajib diisi sebelum mengirim ke WhatsApp.'
          : 'Please enter your message before sending via WhatsApp.',
      });
      return;
    }

    setStatus({ type: null, message: null });
    const lines = [
      formData.name.trim() ? `${isId ? 'Nama' : 'Name'}: ${formData.name.trim()}` : '',
      formData.email.trim() ? `Email: ${formData.email.trim()}` : '',
      `${isId ? 'Pesan' : 'Message'}:\n${trimmedMessage}`,
    ].filter(Boolean);
    const targetUrl = `${waHref}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen py-10 flex items-center justify-center bg-[#0A0E21] px-4 w-full">
      <div className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 w-full max-w-[95%] mx-auto">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-8 lg:mb-12">
          LET&apos;S HAVE A CHAT
        </h2>
        
        {status.message && (
          <div className={`p-4 mb-6 rounded-lg text-center text-lg ${
            status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {status.message}
          </div>
        )}
        
        <form 
          onSubmit={handleSubmit} 
          action="https://api.web3forms.com/submit" 
          method="POST"
          className="space-y-6 lg:space-y-8 text-base lg:text-xl"
        >
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={isId ? 'Nama lengkap atau perusahaan Anda' : 'Your full name or company'}
            className="w-full bg-gray-200 placeholder-gray-600 py-4 lg:py-6 px-6 lg:px-8 rounded-2xl lg:rounded-3xl focus:outline-none text-base lg:text-lg"
            disabled={isSubmitting}
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={isId ? 'Alamat email (contoh: nama@perusahaan.com)' : 'Email address (e.g. name@company.com)'}
            className="w-full bg-gray-200 placeholder-gray-600 py-4 lg:py-6 px-6 lg:px-8 rounded-2xl lg:rounded-3xl focus:outline-none text-base lg:text-lg"
            disabled={isSubmitting}
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder={
              isId
                ? 'Tuliskan informasi posisi, kebutuhan proyek, atau jadwal diskusi...'
                : 'Share the role details, project requirements, or preferred discussion time...'
            }
            rows={4}
            className="w-full bg-gray-200 placeholder-gray-600 py-4 lg:py-6 px-6 lg:px-8 rounded-2xl lg:rounded-3xl focus:outline-none resize-none text-base lg:text-lg"
            disabled={isSubmitting}
          ></textarea>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-3 bg-lime-200 hover:bg-lime-300 active:bg-lime-400 text-black font-semibold py-4 lg:py-6 px-6 rounded-full transition-colors duration-200 text-base lg:text-lg"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>
                {isSubmitting
                  ? (isId ? 'MENGIRIM...' : 'SENDING...')
                  : (isId ? 'KIRIM KE EMAIL' : 'SEND TO EMAIL')}
              </span>
            </button>
            <button
              type="button"
              onClick={handleWhatsAppSend}
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-3 bg-lime-200 hover:bg-lime-300 active:bg-lime-400 text-black font-semibold py-4 lg:py-6 px-6 rounded-full transition-colors duration-200 text-base lg:text-lg"
            >
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" aria-hidden="true">
                <path d="M6.014 8.00613C6.12827 7.1024 7.30277 5.87414 8.23488 6.01043L8.23339 6.00894C9.14051 6.18132 9.85859 7.74261 10.2635 8.44465C10.5504 8.95402 10.3641 9.4701 10.0965 9.68787C9.7355 9.97883 9.17099 10.3803 9.28943 10.7834C9.5 11.5 12 14 13.2296 14.7107C13.695 14.9797 14.0325 14.2702 14.3207 13.9067C14.5301 13.6271 15.0466 13.46 15.5548 13.736C16.3138 14.178 17.0288 14.6917 17.69 15.27C18.0202 15.546 18.0977 15.9539 17.8689 16.385C17.4659 17.1443 16.3003 18.1456 15.4542 17.9421C13.9764 17.5868 8 15.27 6.08033 8.55801C5.97237 8.24048 5.99955 8.12044 6.014 8.00613Z" fill="currentColor"></path>
                <path fillRule="evenodd" clipRule="evenodd" d="M12 23C10.7764 23 10.0994 22.8687 9 22.5L6.89443 23.5528C5.56462 24.2177 4 23.2507 4 21.7639V19.5C1.84655 17.492 1 15.1767 1 12C1 5.92487 5.92487 1 12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23ZM6 18.6303L5.36395 18.0372C3.69087 16.4772 3 14.7331 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C11.0143 21 10.552 20.911 9.63595 20.6038L8.84847 20.3397L6 21.7639V18.6303Z" fill="currentColor"></path>
              </svg>
              <span>{isId ? 'KIRIM KE WHATSAPP' : 'SEND TO WHATSAPP'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
