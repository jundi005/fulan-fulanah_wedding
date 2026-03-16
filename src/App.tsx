import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MapPin, Calendar, Clock, Send, Music } from 'lucide-react';

// --- Elegant Avatar Components ---
const AvatarGroom = () => (
  <div className="relative w-40 h-56 md:w-48 md:h-64 mx-auto arch-frame overflow-hidden bg-gradient-to-b from-rose-100 to-rose-50 border-4 border-white shadow-xl">
    <svg viewBox="0 0 100 100" className="absolute bottom-0 w-full h-5/6 drop-shadow-lg">
      {/* Hair */}
      <path d="M 30 40 C 30 20, 70 20, 70 40 L 70 50 C 70 60, 30 60, 30 50 Z" fill="#4a3022" />
      {/* Face */}
      <circle cx="50" cy="50" r="20" fill="#fcd5ce" />
      {/* Suit/Body */}
      <path d="M 20 90 C 20 70, 80 70, 80 90 L 80 100 L 20 100 Z" fill="#1e293b" />
      {/* Shirt */}
      <path d="M 40 75 L 50 85 L 60 75 L 60 100 L 40 100 Z" fill="#ffffff" />
      {/* Tie */}
      <path d="M 47 85 L 53 85 L 50 95 Z" fill="#9f1239" />
    </svg>
  </div>
);

const AvatarBride = () => (
  <div className="relative w-40 h-56 md:w-48 md:h-64 mx-auto arch-frame overflow-hidden bg-gradient-to-b from-rose-100 to-rose-50 border-4 border-white shadow-xl">
    <svg viewBox="0 0 100 100" className="absolute bottom-0 w-full h-5/6 drop-shadow-lg">
      {/* Hair Back */}
      <path d="M 25 50 C 25 20, 75 20, 75 50 L 75 80 C 75 90, 25 90, 25 80 Z" fill="#4a3022" />
      {/* Face */}
      <circle cx="50" cy="50" r="20" fill="#fcd5ce" />
      {/* Hair Front/Bangs */}
      <path d="M 30 45 C 30 30, 70 30, 70 45 C 60 35, 40 35, 30 45 Z" fill="#4a3022" />
      {/* Dress/Body */}
      <path d="M 25 90 C 25 75, 75 75, 75 90 L 80 100 L 20 100 Z" fill="#ffffff" />
      {/* Crown/Flower */}
      <circle cx="50" cy="28" r="4" fill="#e11d48" />
      <circle cx="43" cy="30" r="3" fill="#f43f5e" />
      <circle cx="57" cy="30" r="3" fill="#f43f5e" />
    </svg>
  </div>
);

// --- Countdown Component ---
const Countdown = () => {
  const calculateTimeLeft = () => {
    const difference = +new Date("2026-03-30T08:00:00") - +new Date();
    let timeLeft = { hari: 0, jam: 0, menit: 0, detik: 0 };
    if (difference > 0) {
      timeLeft = {
        hari: Math.floor(difference / (1000 * 60 * 60 * 24)),
        jam: Math.floor((difference / (1000 * 60 * 60)) % 24),
        menit: Math.floor((difference / 1000 / 60) % 60),
        detik: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  return (
    <div className="flex justify-center gap-3 md:gap-8 mt-8 md:mt-10">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="flex flex-col items-center">
          <div className="w-14 h-14 md:w-20 md:h-20 flex items-center justify-center bg-white/50 backdrop-blur-sm border border-rose-200 rounded-full shadow-sm mb-2">
            <span className="font-serif text-xl md:text-3xl text-rose-800">{value}</span>
          </div>
          <span className="text-[10px] md:text-xs tracking-widest uppercase text-rose-600 font-medium">{unit}</span>
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guestName, setGuestName] = useState('Tamu Undangan');

  // Form State
  const [formData, setFormData] = useState({
    nama: '',
    kehadiran: '',
    jumlahTamu: '1',
    ucapan: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Ganti URL ini dengan URL Web App Google Apps Script Anda
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwFP2r7v4kumT_EppJN-4H2kEjnNxBi0gzJUwSrfWCeNThYBc2IvH3lGBmT6UkMCsV7/exec';

    try {
      const formBody = new FormData();
      formBody.append('nama', formData.nama);
      formBody.append('kehadiran', formData.kehadiran);
      formBody.append('jumlahTamu', formData.kehadiran === 'hadir' ? formData.jumlahTamu : '0');
      formBody.append('ucapan', formData.ucapan);

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: formBody,
        mode: 'no-cors', // Penting untuk menghindari error CORS
      });

      setSubmitStatus('success');
      setFormData({ nama: '', kehadiran: '', jumlahTamu: '1', ucapan: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get guest name from URL parameter
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get('to') || params.get('nama');
    if (name) {
      setGuestName(name);
    }
  }, []);

  // Auto play music when opened
  useEffect(() => {
    if (isOpen) {
      setIsPlaying(true);
    }
  }, [isOpen]);

  const toggleAudio = () => {
    setIsPlaying(!isPlaying);
  };

  const audioRef = useRef<HTMLAudioElement>(null);
    useEffect(() => {
  const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.play().catch(() => {});
    else audio.pause();
  }, [isPlaying]);

  return (
    <div className="min-h-screen bg-rose-50 font-sans text-slate-800 selection:bg-rose-200 selection:text-rose-900 bg-pattern">
      <audio ref={audioRef} loop src="https://dn710908.ca.archive.org/0/items/muq01/02.%20Bride%20of%20Light.mp3" />
      
      {/* Floating Music Button */}
      <AnimatePresence>
        {isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-xl text-white backdrop-blur-md border border-white/20 ${isPlaying ? 'bg-rose-500/80 animate-spin-slow' : 'bg-slate-400/80'}`}
            onClick={toggleAudio}
            style={{ animationDuration: '4s' }}
          >
            <Music size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen ? (
          /* --- Cover Section --- */
          <motion.div
            key="cover"
            exit={{ y: '-100vh', opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-rose-50 bg-pattern overflow-hidden"
          >
            <div className="relative z-10 text-center p-8 md:p-10 max-w-md w-11/12 glass-panel arch-frame !rounded-3xl">
              <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-rose-600 mb-6 font-medium">The Wedding Of</p>
              <h1 className="font-script text-5xl md:text-7xl text-rose-800 mb-4">Fulan & Fulanah</h1>
              <p className="text-rose-600/80 mb-8 md:mb-10 font-serif italic text-base md:text-lg">30 . 03 . 2026</p>
              
              <div className="mb-8 md:mb-10 pt-6 md:pt-8 border-t border-rose-200/50">
                <p className="text-[10px] md:text-xs tracking-widest uppercase text-rose-500 mb-2 md:mb-3">Kepada Yth.</p>
                <p className="font-serif text-xl md:text-2xl text-rose-900">{guestName}</p>
              </div>

              <button
                onClick={() => setIsOpen(true)}
                className="bg-rose-800 text-white px-6 md:px-8 py-3 rounded-full font-medium tracking-widest text-xs md:text-sm uppercase hover:bg-rose-900 transition-all shadow-lg flex items-center justify-center mx-auto gap-2 md:gap-3"
              >
                <Heart size={16} className="animate-pulse text-rose-300" />
                Buka Undangan
              </button>
            </div>
          </motion.div>
        ) : (
          /* --- Main Content --- */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="relative"
          >
            {/* Hero Section */}
            <section className="min-h-screen flex flex-col items-center justify-center relative px-4 py-16 md:py-20 overflow-hidden">
              <motion.div 
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-center z-10 max-w-2xl mx-auto glass-panel p-8 md:p-12 rounded-3xl w-full"
              >
                <p className="text-rose-600 tracking-[0.2em] md:tracking-[0.3em] uppercase text-[10px] md:text-xs mb-4 md:mb-6 font-medium">We Are Getting Married</p>
                <h2 className="font-script text-6xl md:text-8xl text-rose-800 mb-6 md:mb-8">Fulan & Fulanah</h2>
                
                <div className="mb-6 md:mb-8">
                  <p className="text-rose-800 font-serif text-lg md:text-xl mb-3">وَمِنْ ءَايَٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِى ذَٰلِكَ لأيَٰتٍ لِّقَوْمٍ يَتَفَكَّرُونَ</p>
                  <p className="text-rose-700/80 leading-relaxed font-serif italic text-sm md:text-lg">
                    "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang."
                  </p>
                  <p className="text-[10px] md:text-xs tracking-widest uppercase text-rose-500 mt-4 font-medium">(QS. Ar-Rum: 21)</p>
                </div>
                
                <Countdown />
              </motion.div>
            </section>

            {/* Couple Section */}
            <section className="py-16 md:py-24 px-4 relative">
              <div className="max-w-5xl mx-auto">
                <motion.div 
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  className="text-center mb-12 md:mb-20"
                >
                  <h3 className="font-script text-5xl md:text-6xl text-rose-800 mb-4">Mempelai</h3>
                  <p className="text-rose-600/80 font-serif text-base md:text-lg max-w-xl mx-auto">Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:</p>
                </motion.div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
                  {/* Groom */}
                  <motion.div 
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-center"
                  >
                    <AvatarGroom />
                    <h4 className="font-serif text-2xl md:text-3xl text-rose-900 mt-6 md:mt-8 mb-2">Fulan, S.Kom</h4>
                    <p className="text-rose-500 text-[10px] md:text-xs tracking-widest uppercase mb-1">Putra dari</p>
                    <p className="text-rose-800 font-serif text-base md:text-lg">Bapak Fulan Senior &<br/>Ibu Fulanah Senior</p>
                  </motion.div>

                  {/* Divider */}
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-rose-300 text-5xl md:text-6xl font-script my-4 md:my-0"
                  >
                    &
                  </motion.div>

                  {/* Bride */}
                  <motion.div 
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-center"
                  >
                    <AvatarBride />
                    <h4 className="font-serif text-2xl md:text-3xl text-rose-900 mt-6 md:mt-8 mb-2">Fulanah, S.E</h4>
                    <p className="text-rose-500 text-[10px] md:text-xs tracking-widest uppercase mb-1">Putri dari</p>
                    <p className="text-rose-800 font-serif text-base md:text-lg">Bapak Fulanah Senior &<br/>Ibu Fulanah Senior</p>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Event Details */}
            <section className="py-16 md:py-24 px-4 bg-white/50 backdrop-blur-sm border-y border-rose-100 relative overflow-hidden">
              <div className="max-w-5xl mx-auto relative z-10">
                <motion.div 
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  className="text-center mb-12 md:mb-20"
                >
                  <h3 className="font-script text-5xl md:text-6xl text-rose-800 mb-4">Waktu & Tempat</h3>
                  <p className="text-rose-600/80 font-serif text-base md:text-lg">Rangkaian acara akan diselenggarakan pada:</p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 md:gap-10">
                  {/* Akad */}
                  <motion.div 
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="glass-panel p-8 md:p-10 rounded-3xl text-center relative overflow-hidden"
                  >
                    {/* Background Pattern for Card */}
                    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%239f1239\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
                    
                    <div className="relative z-10">
                      <h4 className="font-serif text-2xl md:text-3xl text-rose-900 mb-6 md:mb-8">Akad Nikah</h4>
                      
                      <div className="space-y-4 md:space-y-6 mb-8 md:mb-10">
                        <div className="flex flex-col items-center justify-center text-rose-800">
                          <Calendar className="text-rose-400 mb-2" size={20} strokeWidth={1.5} />
                          <span className="font-serif text-lg md:text-xl">Senin, 30 Maret 2026</span>
                        </div>
                        <div className="flex flex-col items-center justify-center text-rose-800">
                          <Clock className="text-rose-400 mb-2" size={20} strokeWidth={1.5} />
                          <span className="font-serif text-lg md:text-xl">08:00 WIB - Selesai</span>
                        </div>
                        <div className="flex flex-col items-center justify-center text-rose-800 pt-4 md:pt-6 border-t border-rose-200/50">
                          <MapPin className="text-rose-400 mb-2" size={20} strokeWidth={1.5} />
                          <span className="font-medium text-base md:text-lg mb-1">Komplek PonPes Dhiyaaussalaf, Karang makmur</span>
                          <span className="text-xs md:text-sm text-rose-600/80">Lr. As sakinah</span>
                        </div>
                      </div>

                      <a href="https://maps.app.goo.gl/SfDDepSQu92xpRqN7" className="inline-block border border-rose-300 text-rose-700 px-6 md:px-8 py-2 md:py-3 rounded-full text-[10px] md:text-sm tracking-widest uppercase hover:bg-rose-50 transition-colors bg-white/50">
                        Lihat Peta
                      </a>
                    </div>
                  </motion.div>

                  {/* Resepsi */}
                  <motion.div 
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="glass-panel p-8 md:p-10 rounded-3xl text-center relative overflow-hidden bg-rose-800/5 border-rose-200"
                  >
                    {/* Background Pattern for Card */}
                    <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'52\' height=\'26\' viewBox=\'0 0 52 26\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%239f1239\' fill-opacity=\'1\'%3E%3Cpath d=\'M10 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm16 6c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm16 6c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM42 0c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm-16-6c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm-16-6c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

                    <div className="relative z-10">
                      <h4 className="font-serif text-2xl md:text-3xl text-rose-900 mb-6 md:mb-8">Resepsi</h4>
                      
                      <div className="space-y-4 md:space-y-6 mb-8 md:mb-10">
                        <div className="flex flex-col items-center justify-center text-rose-800">
                          <Calendar className="text-rose-400 mb-2" size={20} strokeWidth={1.5} />
                          <span className="font-serif text-lg md:text-xl">Senin, 30 Maret 2026</span>
                        </div>
                        <div className="flex flex-col items-center justify-center text-rose-800">
                          <Clock className="text-rose-400 mb-2" size={20} strokeWidth={1.5} />
                          <span className="font-serif text-lg md:text-xl">11:00 WIB - 14:00 WIB</span>
                        </div>
                        <div className="flex flex-col items-center justify-center text-rose-800 pt-4 md:pt-6 border-t border-rose-200/50">
                          <MapPin className="text-rose-400 mb-2" size={20} strokeWidth={1.5} />
                          <span className="font-medium text-base md:text-lg mb-1">Rumah mempelai wanita</span>
                          <span className="text-xs md:text-sm text-rose-600/80">Lr. As sakinah, Komplek PonPes Dhiyaaussalaf, Karang makmur</span>
                        </div>
                      </div>

                      <a href="https://maps.app.goo.gl/SfDDepSQu92xpRqN7" className="inline-block bg-rose-800 text-white px-6 md:px-8 py-2 md:py-3 rounded-full text-[10px] md:text-sm tracking-widest uppercase hover:bg-rose-900 transition-colors shadow-md">
                        Lihat Peta
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* RSVP & Wishes */}
            <section className="py-16 md:py-24 px-4 relative overflow-hidden">
              <div className="max-w-2xl mx-auto relative z-10">
                <motion.div 
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  className="glass-panel p-8 md:p-14 rounded-3xl"
                >
                  <div className="text-center mb-10 md:mb-12">
                    <h3 className="font-script text-5xl md:text-6xl text-rose-800 mb-4">RSVP & Ucapan</h3>
                    <p className="text-rose-600/80 font-serif text-base md:text-lg">Kehadiran dan doa restu Anda adalah kado terindah bagi kami.</p>
                  </div>

                  <form className="space-y-6 md:space-y-8" onSubmit={handleSubmit}>
                    <div>
                      <label className="block text-[10px] md:text-xs tracking-widest uppercase text-rose-500 mb-1">Nama Lengkap</label>
                      <input 
                        type="text" 
                        required
                        value={formData.nama}
                        onChange={(e) => setFormData({...formData, nama: e.target.value})}
                        className="input-elegant text-sm md:text-base"
                        placeholder="Masukkan nama Anda"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-[10px] md:text-xs tracking-widest uppercase text-rose-500 mb-1">Konfirmasi Kehadiran</label>
                      <select 
                        required
                        value={formData.kehadiran}
                        onChange={(e) => setFormData({...formData, kehadiran: e.target.value})}
                        className="input-elegant text-sm md:text-base"
                      >
                        <option value="" disabled>Pilih Kehadiran</option>
                        <option value="hadir">Ya, Saya akan hadir</option>
                        <option value="tidak">Maaf, Saya tidak bisa hadir</option>
                      </select>
                    </div>

                    <AnimatePresence>
                      {formData.kehadiran === 'hadir' && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }} 
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-2">
                            <label className="block text-[10px] md:text-xs tracking-widest uppercase text-rose-500 mb-1">Jumlah Tamu</label>
                            <select 
                              value={formData.jumlahTamu}
                              onChange={(e) => setFormData({...formData, jumlahTamu: e.target.value})}
                              className="input-elegant text-sm md:text-base"
                            >
                              <option value="1">1 Orang</option>
                              <option value="2">2 Orang</option>
                              <option value="3">3 Orang</option>
                              <option value="4">4 Orang</option>
                              <option value="5">5 Orang</option>
                            </select>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div>
                      <label className="block text-[10px] md:text-xs tracking-widest uppercase text-rose-500 mb-1">Ucapan & Doa</label>
                      <textarea 
                        required
                        rows={3}
                        value={formData.ucapan}
                        onChange={(e) => setFormData({...formData, ucapan: e.target.value})}
                        className="input-elegant resize-none text-sm md:text-base"
                        placeholder="Tuliskan ucapan dan doa untuk kedua mempelai"
                      ></textarea>
                    </div>

                    {submitStatus === 'success' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 md:p-4 bg-white/80 border border-green-200 text-green-800 rounded-xl text-xs md:text-sm text-center font-medium">
                        Terima kasih! RSVP dan ucapan Anda telah terkirim.
                      </motion.div>
                    )}
                    {submitStatus === 'error' && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 md:p-4 bg-white/80 border border-red-200 text-red-800 rounded-xl text-xs md:text-sm text-center font-medium">
                        Maaf, terjadi kesalahan. Silakan coba lagi.
                      </motion.div>
                    )}

                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full text-white py-3 md:py-4 rounded-full text-xs md:text-sm tracking-widest uppercase font-medium shadow-lg flex items-center justify-center gap-2 md:gap-3 transition-all ${isSubmitting ? 'bg-rose-300 cursor-not-allowed' : 'bg-rose-800 hover:bg-rose-900'}`}
                    >
                      <Send size={16} className={isSubmitting ? 'animate-pulse' : ''} />
                      {isSubmitting ? 'Mengirim...' : 'Kirim Ucapan'}
                    </button>
                  </form>
                </motion.div>
              </div>
            </section>

            {/* Footer */}
            <footer className="py-10 md:py-12 text-center border-t border-rose-200/50">
              <p className="font-script text-3xl md:text-4xl text-rose-800 mb-2 md:mb-3">Fulan & Fulanah</p>
              <p className="text-[10px] md:text-xs tracking-widest uppercase text-rose-500">
                Made with <Heart size={12} className="inline text-rose-600 mx-1" fill="currentColor" /> for the special day
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

