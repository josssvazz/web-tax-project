import React, { useState } from 'react';
import { translations } from '../constants/translations';

const MapPin = ({ size }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
const Phone = ({ size }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
const Mail = ({ size }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>;
const Clock = ({ size }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>;

const Contact = ({ lang }) => {
    const t = translations[lang];
    const isEn = lang === 'en';
    const [status, setStatus] = useState('idle');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            const response = await fetch('https://formsubmit.co/ajax/0a4387f666457e80b628d5e16def1f7a', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: e.target.name.value,
                    phone: e.target.phone.value,
                    email: e.target.email.value,
                    service: e.target.service.value,
                    message: e.target.message.value,
                    _subject: `New Lead from CEV Taxes Website`
                })
            });

            if (response.ok) {
                setStatus('success');
                e.target.reset();
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }

        // Reset status after a few seconds
        setTimeout(() => setStatus('idle'), 5000);
    };

    return (
        <section id="contact" className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-16 lg:gap-24">
                <div className="lg:w-2/5 space-y-12 flex flex-col items-center lg:items-start text-center lg:text-left">
                    <div>
                        <h2 className="text-4xl lg:text-5xl font-black text-[#2b4c8c] tracking-tighter mb-6 uppercase italic leading-[1.1]">{t.contact.title}</h2>
                        <p className="text-slate-500 text-lg font-medium">{t.contact.subtitle}</p>
                    </div>

                    <div className="space-y-10 w-full">
                        {[
                            { icon: MapPin, title: isEn ? "Office Address" : "Dirección de Oficina", detail: "4603 N Armenia Ave, Tampa, FL 33603" },
                            { icon: Phone, title: isEn ? "Direct Phones" : "Teléfonos Directos", detail: "(813) 930-8015 / (813) 416-2166" },
                            { icon: Mail, title: isEn ? "Email Inquiries" : "Consultas por Email", detail: "contact@cevtaxes.com" }
                        ].map((item, i) => (
                            <div key={i} className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-6 group">
                                <div className="w-14 h-14 bg-[#2b4c8c]/5 rounded-2xl flex items-center justify-center text-[#2b4c8c] group-hover:bg-[#2b4c8c] group-hover:text-white transition-all shrink-0 shadow-sm border border-slate-100">
                                    <item.icon size={26} />
                                </div>
                                <div>
                                    <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-slate-600 mb-2 leading-none">{item.title}</h3>
                                    <p className="text-lg font-black text-[#0a1a3a] leading-tight break-words max-w-[280px] lg:max-w-none mx-auto lg:mx-0">{item.detail}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-8 lg:p-10 w-full max-w-sm lg:max-w-none bg-slate-50 rounded-[2.5rem] border border-slate-100 shadow-inner">
                        <div className="flex justify-center lg:justify-start items-center gap-4 text-[#2b4c8c] mb-8">
                            <Clock size={22} className="shrink-0" />
                            <span className="font-black text-xs uppercase tracking-[0.3em] border-b border-[#2b4c8c] pb-1">{isEn ? 'Office Hours' : 'Horario de Atención'}</span>
                        </div>
                        <div className="space-y-5">
                            {[
                                { days: isEn ? "Mon - Fri" : "Lun - Vie", hours: "9:00 AM - 6:00 PM" },
                                { days: isEn ? "Sat" : "Sáb", hours: "10:00 AM - 4:00 PM" },
                                { days: isEn ? "Sun" : "Dom", hours: isEn ? "Closed" : "Cerrado", closed: true }
                            ].map((slot, i) => (
                                <div key={i} className="flex justify-between items-center text-sm font-black border-b border-slate-200/60 pb-3 last:border-0">
                                    <span className="text-slate-600 uppercase tracking-widest text-[11px]">{slot.days}</span>
                                    <span className={slot.closed ? "text-[#547c2a] uppercase" : "text-[#2b4c8c]"}>{slot.hours}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* GOOGLE MAPS IFRAME */}
                    <div className="w-full aspect-square md:aspect-video lg:aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-slate-50 group">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3522.618641477785!2d-82.48512112359483!3d27.99026361300951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c2c39634d3f741%3A0x8e8e788e0e7a8370!2s4603%20N%20Armenia%20Ave%2C%20Tampa%2C%20FL%2033603!5e0!3m2!1sen!2sus!4v1709307000000!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Google Maps - CEV Taxes Office"
                            className="group-hover:scale-110 transition-transform duration-[2000ms]"
                        ></iframe>
                    </div>
                </div>

                <div className="lg:w-3/5 bg-slate-900 rounded-[3.5rem] p-10 lg:p-16 shadow-[0_50px_100px_-20px_rgba(10,26,58,0.5)] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-[#2b4c8c] opacity-20 blur-[100px]"></div>
                    <div className="relative z-10">
                        <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-10 text-center">
                            {lang === 'es' ? 'Envíenos un mensaje' : 'Send us a message'}
                        </h3>
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {status === 'success' && (
                                <div className="bg-green-500/20 border border-green-500/50 text-green-200 p-4 rounded-xl text-center font-bold text-sm mb-6">
                                    {isEn ? 'Thank you! Your message has been sent successfully.' : '¡Gracias! Su mensaje ha sido enviado correctamente.'}
                                </div>
                            )}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-2">{t.contact.form.name}</label>
                                    <input id="name" name="name" type="text" required className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white focus:outline-none focus:border-[#84bd47] transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-2">{t.contact.form.phone}</label>
                                    <input id="phone" name="phone" type="tel" required className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white focus:outline-none focus:border-[#84bd47] transition-all" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-2">{t.contact.form.email}</label>
                                <input id="email" name="email" type="email" required className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white focus:outline-none focus:border-[#84bd47] transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="service" className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-2">{t.contact.form.service}</label>
                                <select id="service" name="service" required defaultValue="" className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white focus:outline-none focus:border-[#84bd47] transition-all cursor-pointer">
                                    <option value="" disabled className="text-slate-900">{t.contact.form.service}</option>
                                    {t.services.s1.list.map((s, i) => <option key={i} value={s} className="text-slate-900">{s}</option>)}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-[10px] font-black uppercase tracking-widest text-slate-300 px-2">{t.contact.form.message}</label>
                                <textarea id="message" name="message" rows="4" required className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl text-white focus:outline-none focus:border-[#84bd47] transition-all resize-none"></textarea>
                            </div>
                            <button
                                type="submit"
                                disabled={status === 'submitting' || status === 'success'}
                                className={`w-full py-6 rounded-2xl font-black uppercase tracking-[0.3em] transition-all shadow-xl mt-4 ${status === 'success' ? 'bg-green-500 text-white' :
                                    status === 'error' ? 'bg-red-500 text-white' :
                                        status === 'submitting' ? 'bg-[#84bd47]/50 text-[#0a1a3a]/50 cursor-not-allowed' :
                                            'bg-[#84bd47] text-[#0a1a3a] hover:bg-white active:scale-95'
                                    }`}
                            >
                                {status === 'submitting' ? (isEn ? 'Sending...' : 'Enviando...') :
                                    status === 'success' ? (isEn ? 'Message Sent!' : '¡Mensaje Enviado!') :
                                        status === 'error' ? (isEn ? 'Error. Try Again' : 'Error. Intente Nuevamente') :
                                            t.contact.form.submit}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
