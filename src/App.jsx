import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, Activity, Moon, Clock, Brain, AlertTriangle, 
  Play, PauseCircle, Wind, BookOpen, Smile, Frown, Meh, 
  Coins, Lock, BarChart2, Shield, PhoneCall, ChevronLeft,
  Smartphone, User, ArrowRight, Settings, Bell, ChevronRight, 
  X, Camera, Check
} from 'lucide-react';

const formatTime = (totalSeconds) => {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h > 0) return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

const PauseeApp = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [activeTab, setActiveTab] = useState('home');

  // --- STATE BARU (Global untuk fitur Profil & Tema) ---
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showToast, setShowToast] = useState(null); // State notifikasi pop-up
  const [profileImage, setProfileImage] = useState('https://via.placeholder.com/150/d8b4fe/ffffff?text=FOTO'); // State foto profil
  const [isConnectingWearable, setIsConnectingWearable] = useState(false);
  const [wearableConnected, setWearableConnected] = useState(false);
  const fileInputRef = useRef(null);

  // Helper styles untuk Dark Mode agar kode lebih bersih
  const themeBg = isDarkMode ? 'bg-gray-900' : 'bg-gray-50';
  const cardBg = isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100';
  const textPrimary = isDarkMode ? 'text-white' : 'text-gray-800';
  const textSecondary = isDarkMode ? 'text-gray-400' : 'text-gray-500';

  // Fungsi memunculkan notifikasi (Toast)
  const triggerToast = (message) => {
    setShowToast(message);
    setTimeout(() => setShowToast(null), 3000);
  };

  const navigateTo = (screen, tab = null) => {
    setCurrentScreen(screen);
    if (tab) setActiveTab(tab);
    else if (screen === 'home') setActiveTab('home');
    else if (screen === 'blockchain_analytics') setActiveTab('stats');
    else if (screen === 'profile') setActiveTab('profile');
  };

  const Header = ({ title, showBack = true, onBack = () => navigateTo('home') }) => (
    <div className={`flex items-center justify-between p-4 border-b shadow-sm sticky top-0 z-20 transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'}`}>
      {showBack ? (
        <button onClick={onBack} className={`p-2 -ml-2 transition-colors ${textSecondary} hover:text-purple-500`}>
          <ChevronLeft size={24} />
        </button>
      ) : (
        <div className="w-10"></div>
      )}
      <h1 className={`text-lg font-semibold ${textPrimary} transition-colors duration-300`}>{title}</h1>
      <div className="w-10"></div>
    </div>
  );

  const HomeScreen = () => (
    <div className={`p-6 space-y-6 min-h-screen pb-32 transition-colors duration-300 ${themeBg}`}>
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 mb-4 relative">
          <img 
            src="logo.png" 
            alt="Pausee Logo" 
            className={`w-full h-full object-cover rounded-2xl shadow-sm ${isDarkMode ? 'opacity-90' : ''}`}
            onError={(e) => { e.target.src = 'https://via.placeholder.com/150/9333ea/ffffff?text=LOGO'; }}
          />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full animate-pulse"></div>
        </div>
        <h1 className={`text-3xl font-bold tracking-tight transition-colors duration-300 ${textPrimary}`}>PAUSEE</h1>
        <p className={`text-sm mt-2 font-medium transition-colors duration-300 ${textSecondary}`}>Pause the Scroll, Empower the Soul.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          { id: 'detector', icon: AlertTriangle, title: 'AI Doom Scroll Detector', color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/30', desc: 'Deteksi & Jeda' },
          { id: 'blockchain_analytics', icon: BarChart2, title: 'Track Record & Blockchain', color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900/30', desc: 'Data & Reward' },
          { id: 'focus', icon: Lock, title: 'Focus Mode Shield', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/30', desc: 'Kunci Gangguan' },
          { id: 'bio_emotion', icon: Activity, title: 'Health & Emotion Check', color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/30', desc: 'Monitor Fisik & Mental' },
          { id: 'recommendation', icon: Brain, title: 'AI Recommendation', color: 'text-cyan-500', bg: 'bg-cyan-50 dark:bg-cyan-900/30', desc: 'Aktivitas Sehat' },
          { id: 'safety', icon: Shield, title: 'Safety & Guardian', color: 'text-teal-500', bg: 'bg-teal-50 dark:bg-teal-900/30', desc: 'Pantau & Bantuan' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => navigateTo(item.id)}
            className={`flex flex-col items-start p-4 rounded-3xl shadow-sm border transition-all duration-300 ease-out hover:border-purple-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.25)] active:scale-95 active:border-purple-400 active:shadow-[0_0_30px_rgba(147,51,234,0.6)] text-left group relative ${cardBg}`}
          >
            <div className={`p-3 rounded-2xl ${item.bg} ${item.color} mb-3 group-hover:scale-110 transition-transform duration-300`}>
              <item.icon size={24} />
            </div>
            <span className={`text-sm font-bold leading-tight mb-1 transition-colors duration-300 ${textPrimary}`}>{item.title}</span>
            <span className="text-[10px] font-medium text-gray-400">{item.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const DetectorScreen = () => (
    <div className={`min-h-screen pb-40 transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Header title="AI Doom Scroll Detector" />
      <div className="p-6 flex flex-col items-center">
        <div className="relative w-48 h-48 mb-8 mt-4">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke={isDarkMode ? "#374151" : "#F3F4F6"} strokeWidth="10" />
            <circle cx="50" cy="50" r="45" fill="none" stroke="#9b87f5" strokeWidth="10" strokeDasharray="283" strokeDashoffset="51" className="transition-all duration-1000 ease-out" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-5xl font-bold ${textPrimary}`}>82%</span>
          </div>
        </div>
        
        <h2 className={`text-xl font-bold mb-1 ${textPrimary}`}>Risiko Doom Scrolling</h2>
        <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm font-bold mb-8">Tinggi</span>

        <div className="w-full grid grid-cols-2 gap-4 mb-6">
          <div className={`p-4 rounded-2xl border ${cardBg}`}>
            <p className={`text-xs font-medium mb-1 ${textSecondary}`}>Durasi Scrolling</p>
            <p className={`text-2xl font-bold ${textPrimary}`}>47 <span className="text-sm font-normal">mnt</span></p>
          </div>
          <div className={`p-4 rounded-2xl border ${cardBg}`}>
            <p className={`text-xs font-medium mb-1 ${textSecondary}`}>Konten Negatif</p>
            <p className={`text-2xl font-bold ${textPrimary}`}>82%</p>
          </div>
        </div>

        <div className={`w-full p-4 rounded-2xl flex flex-col gap-3 border ${isDarkMode ? 'bg-orange-900/20 border-orange-800' : 'bg-orange-50 border-orange-200'}`}>
          <div className="flex items-center gap-2 text-orange-500 font-bold">
            <AlertTriangle size={20} />
            Peringatan AI
          </div>
          <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Kamu sudah scrolling terlalu lama dan terpapar banyak berita negatif. Mau pause sebentar?</p>
          <button onClick={() => navigateTo('intervention')} className="w-full py-3 bg-purple-500 hover:bg-purple-600 text-white font-bold rounded-xl shadow-md transition-colors">
            Pause Sekarang
          </button>
        </div>
      </div>
    </div>
  );

  const InterventionScreen = () => {
    const [timerState, setTimerState] = useState('menu'); 
    const [selectedActivity, setSelectedActivity] = useState(null); 
    const [timeLeft, setTimeLeft] = useState(0);

    useEffect(() => {
      let interval;
      if (timerState === 'running' && timeLeft > 0) {
        interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      } else if (timerState === 'running' && timeLeft === 0) {
        setTimerState('menu');
      }
      return () => clearInterval(interval);
    }, [timerState, timeLeft]);

    const handleSelectActivity = (activity) => {
      setSelectedActivity(activity);
      setTimerState('select_time');
    };

    const startTimer = (minutes) => {
      setTimeLeft(minutes * 60);
      setTimerState('running');
    };

    const handleBack = () => {
      if (timerState === 'running' || timerState === 'select_time') {
        setTimerState('menu');
      } else {
        navigateTo('detector');
      }
    };

    return (
      <div className={`min-h-screen pb-40 flex flex-col transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-purple-50'}`}>
        <Header title={timerState === 'running' ? "Sedang Fokus..." : "Saatnya Pause"} onBack={handleBack} />
        
        <div className="flex-1 flex flex-col items-center p-6 text-center pt-8">
          
          <div className={`w-32 h-32 rounded-full flex items-center justify-center mb-8 shadow-inner relative overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-purple-200'}`}>
             <div className={`absolute inset-0 bg-gradient-to-br from-purple-300 to-purple-500 opacity-30 ${timerState === 'running' ? 'animate-ping' : 'animate-pulse'}`}></div>
             {selectedActivity === 'Journaling' ? <BookOpen size={48} className="text-purple-500 z-10" /> : 
              selectedActivity === 'Breathing' ? <Wind size={48} className="text-purple-500 z-10" /> : 
              <Clock size={48} className="text-purple-500 z-10" />}
          </div>

          <h2 className={`text-xl font-medium mb-2 max-w-[250px] ${textPrimary}`}>
            {timerState === 'running' ? `Lakukan ${selectedActivity}mu` : "Tarik napas dalam-dalam. Kamu berharga."}
          </h2>

          <div className="text-6xl font-light text-purple-500 my-8 tabular-nums tracking-tight">
            {timerState === 'running' ? formatTime(timeLeft) : (timerState === 'select_time' ? "00:00" : "Pause")}
          </div>

          {timerState === 'running' && (
            <button onClick={() => setTimerState('menu')} className="px-6 py-2 bg-red-100 text-red-600 rounded-full font-semibold text-sm mb-8 hover:bg-red-200">
              Batalkan
            </button>
          )}

          {timerState === 'menu' && (
            <div className="w-full space-y-3 mt-4">
              <p className={`text-sm font-medium mb-4 ${textSecondary}`}>Pilih aktivitas jedamu:</p>
              <button onClick={() => handleSelectActivity('Jeda Bebas')} className={`w-full py-4 font-semibold rounded-2xl shadow-sm flex items-center justify-center gap-2 border transition-colors ${isDarkMode ? 'bg-gray-800 text-purple-400 border-gray-700 hover:bg-gray-700' : 'bg-white text-purple-600 border-purple-200 hover:bg-purple-50'}`}>
                <Clock size={20} /> Jeda Bebas
              </button>
              <button onClick={() => handleSelectActivity('Journaling')} className={`w-full py-4 font-semibold rounded-2xl shadow-sm flex items-center justify-center gap-2 border transition-colors ${isDarkMode ? 'bg-gray-800 text-purple-400 border-gray-700 hover:bg-gray-700' : 'bg-white text-purple-600 border-purple-200 hover:bg-purple-50'}`}>
                <BookOpen size={20} /> Journaling
              </button>
              <button onClick={() => handleSelectActivity('Breathing')} className="w-full py-4 bg-purple-500 text-white font-semibold rounded-2xl shadow-md hover:bg-purple-600 flex items-center justify-center gap-2 transition-colors">
                <Wind size={20} /> Breathing Exercise
              </button>
            </div>
          )}

          {timerState === 'select_time' && (
            <div className="w-full space-y-3 mt-4 animate-in slide-in-from-bottom-10">
              <p className={`text-sm font-medium mb-4 ${textSecondary}`}>Atur waktu {selectedActivity}:</p>
              <div className="grid grid-cols-2 gap-3">
                {[1, 5, 15, 30, 60, 90].map(mins => (
                   <button key={mins} onClick={() => startTimer(mins)} className={`py-3 border rounded-xl font-semibold transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700 text-gray-200 hover:bg-gray-700 hover:border-purple-500' : 'bg-white border-gray-200 text-gray-700 hover:bg-purple-50 hover:border-purple-300'}`}>
                     {mins >= 60 ? (mins === 60 ? '1 Jam' : '1.5 Jam') : `${mins} Menit`}
                   </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const BlockchainAnalyticsScreen = () => {
    const [period, setPeriod] = useState('Harian');
    const isAbnormal = period === 'Harian' || period === 'Bulanan'; 
    
    return (
      <div className={`min-h-screen pb-32 transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <Header title="Data & Track Record" />
        <div className="p-6">
          
          <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl p-6 text-white shadow-lg mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm font-medium text-purple-200 mb-1">Wellness Token Balance</p>
                <div className="flex items-center gap-2">
                  <Coins size={24} className="text-yellow-400" />
                  <span className="text-3xl font-bold tracking-tight">1,250</span>
                </div>
              </div>
              <button className="px-3 py-1 bg-white/20 rounded-lg text-xs font-semibold backdrop-blur-sm">Tukar</button>
            </div>
            <p className="text-[10px] text-purple-300 uppercase tracking-widest border-t border-white/20 pt-2">Terhubung ke Blockchain Network</p>
          </div>

          <div className={`flex p-1 rounded-xl mb-6 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
            {['Harian', 'Mingguan', 'Bulanan'].map(p => (
              <button 
                key={p} 
                onClick={() => setPeriod(p)}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${period === p ? (isDarkMode ? 'bg-gray-700 text-white shadow-sm' : 'bg-white text-gray-800 shadow-sm') : textSecondary}`}
              >
                {p}
              </button>
            ))}
          </div>

          {isAbnormal && (
            <div className={`mb-6 border rounded-2xl p-4 flex gap-3 items-start animate-in fade-in ${isDarkMode ? 'bg-red-900/20 border-red-800/50' : 'bg-red-50 border-red-200'}`}>
              <div className="p-2 bg-red-100 text-red-600 rounded-full shrink-0">
                <AlertTriangle size={20} />
              </div>
              <div>
                <h4 className={`text-sm font-bold mb-1 ${isDarkMode ? 'text-red-400' : 'text-red-700'}`}>AI Mendeteksi Penggunaan Tidak Wajar</h4>
                <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-red-300' : 'text-red-600'}`}>
                  Screen time kamu hari ini mencapai 8 jam. Jika ini diteruskan, kamu berisiko tinggi mengalami <b>Computer Vision Syndrome</b> dan <b>Insomnia</b>. Segera kurangi!
                </p>
              </div>
            </div>
          )}

          <h3 className={`text-base font-bold mb-4 ${textPrimary}`}>Statistik {period}</h3>
          <div className="grid grid-cols-2 gap-4 mb-8">
             <div className={`p-4 rounded-2xl border flex flex-col justify-between ${cardBg}`}>
                <div className={`flex items-center gap-2 mb-2 ${textSecondary}`}>
                  <Smartphone size={16} /> <span className="text-xs font-semibold">Screen Time</span>
                </div>
                <p className={`text-2xl font-bold ${isAbnormal ? 'text-red-500' : textPrimary}`}>
                  {period === 'Harian' ? '8j 12m' : period === 'Mingguan' ? '35j 10m' : '152j'}
                </p>
             </div>
             <div className={`p-4 rounded-2xl border flex flex-col justify-between ${cardBg}`}>
                <div className={`flex items-center gap-2 mb-2 ${textSecondary}`}>
                  <PauseCircle size={16} /> <span className="text-xs font-semibold">Pause Konsistensi</span>
                </div>
                <p className="text-2xl font-bold text-purple-500">
                  {period === 'Harian' ? '45%' : period === 'Mingguan' ? '68%' : '72%'}
                </p>
             </div>
          </div>

          <h3 className={`text-base font-bold mb-4 ${textPrimary}`}>Riwayat Aktivitas & Reward</h3>
          <div className="space-y-3">
            {[
              { action: 'Doom Scroll Terdeteksi', detail: 'TikTok (2 jam)', token: '-10', type: 'danger', time: '1 jam lalu' },
              { action: 'Menyelesaikan Breathing 5m', detail: 'Intervensi berhasil', token: '+15', type: 'success', time: '3 jam lalu' },
              { action: 'Fokus Mode Aktif', detail: 'Belajar (1 jam)', token: '+50', type: 'success', time: 'Kemarin' },
            ].map((item, i) => (
              <div key={i} className={`flex items-center justify-between p-4 border rounded-xl shadow-sm ${cardBg}`}>
                <div className="flex flex-col">
                  <span className={`text-sm font-bold ${textPrimary}`}>{item.action}</span>
                  <span className={`text-xs ${textSecondary}`}>{item.detail} • {item.time}</span>
                </div>
                <span className={`text-sm font-bold px-2 py-1 rounded-md ${item.type === 'success' ? 'bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400'}`}>
                  {item.token}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const FocusScreen = () => {
    const [isFocusing, setIsFocusing] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);

    const startFocus = () => {
      setTimeLeft(25 * 60);
      setIsFocusing(true);
    };

    const stopFocus = () => {
      setIsFocusing(false);
      setTimeLeft(0);
    };

    useEffect(() => {
      let interval;
      if (isFocusing && timeLeft > 0) {
        interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      } else if (isFocusing && timeLeft === 0) {
        setIsFocusing(false);
      }
      return () => clearInterval(interval);
    }, [isFocusing, timeLeft]);

    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <Header title="Focus Mode Shield" />
        <div className="p-6">
          <div className={`rounded-3xl p-6 text-white shadow-lg mb-8 flex flex-col items-center justify-center relative overflow-hidden transition-colors duration-500 ${isFocusing ? 'bg-purple-600' : (isDarkMode ? 'bg-gray-800' : 'bg-gray-800')}`}>
            <Lock size={32} className={`mb-4 ${isFocusing ? 'text-purple-200' : 'text-gray-400'}`} />
            <p className={`text-sm font-medium uppercase tracking-widest mb-1 ${isFocusing ? 'text-purple-200' : 'text-gray-400'}`}>
              {isFocusing ? 'Aktif: Sesi Fokus' : 'Mode Siap'}
            </p>
            <p className="text-xs text-white/50 mb-2">{isFocusing ? 'Sisa Waktu' : 'Waktu Default'}</p>
            <div className="text-5xl font-light tabular-nums tracking-tight mb-6">
              {isFocusing ? formatTime(timeLeft) : '25:00'}
            </div>
            
            {!isFocusing ? (
              <button onClick={startFocus} className="px-8 py-3 bg-white text-gray-900 font-bold rounded-full shadow-md hover:bg-gray-100">
                Mulai Fokus
              </button>
            ) : (
              <button onClick={stopFocus} className="px-8 py-3 bg-red-500 text-white font-bold rounded-full shadow-md hover:bg-red-600">
                Hentikan
              </button>
            )}
          </div>

          <h3 className={`text-base font-bold mb-4 ${textPrimary}`}>Aplikasi Dikunci Otomatis</h3>
          <div className="space-y-3 mb-6">
            {[
              { name: 'TikTok', limit: '0 menit', icon: '🎵', color: 'bg-black text-white' },
              { name: 'Instagram', limit: '0 menit', icon: '📸', color: 'bg-pink-500 text-white' },
              { name: 'YouTube', limit: '0 menit', icon: '▶️', color: 'bg-red-500 text-white' },
            ].map((app, i) => (
              <div key={i} className={`flex items-center justify-between p-4 rounded-2xl border transition-opacity ${isFocusing ? 'opacity-50 grayscale' : ''} ${cardBg}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${app.color}`}>
                    {app.icon}
                  </div>
                  <div>
                    <p className={`text-sm font-bold ${textPrimary}`}>{app.name}</p>
                    <p className={`text-xs font-medium ${textSecondary}`}>Akses ditutup saat fokus</p>
                  </div>
                </div>
                {isFocusing && <Lock size={16} className={textSecondary} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const RecommendationScreen = () => {
    const [selectedDetail, setSelectedDetail] = useState(null);

    const recs = [
      { id: 'stretch', title: 'Stretching 3 Menit', desc: 'Lepaskan ketegangan leher & punggung', icon: Activity, bg: 'bg-blue-100 text-blue-500 dark:bg-blue-900/30', content: 'Berdiri tegak, rentangkan tangan ke atas selama 15 detik. Lalu tekuk leher ke kiri dan kanan perlahan.' },
      { id: 'water', title: 'Minum Air Putih', desc: 'Sistem mendeteksi kamu kurang gerak', icon: Wind, bg: 'bg-cyan-100 text-cyan-500 dark:bg-cyan-900/30', content: 'Ambil jeda sekarang, berjalanlah ke dapur dan minum 1-2 gelas air putih.' },
      { id: 'article', title: 'Baca Artikel: Mindful Living', desc: 'Cara lepas dari FOMO', icon: BookOpen, bg: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30', content: 'FOMO adalah ilusi digital. Pahami bahwa tidak semua tren harus diikuti.' },
      { id: 'meditate', title: 'Meditasi Ringan', desc: 'Tenangkan pikiran', icon: Brain, bg: 'bg-purple-100 text-purple-500 dark:bg-purple-900/30', content: 'Duduk dengan nyaman. Pejamkan mata. Tarik napas 4 detik, tahan 7 detik, embuskan 8 detik.' },
    ];

    return (
      <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <Header title="Rekomendasi AI" />
        
        {selectedDetail && (
          <div className={`fixed inset-0 z-50 flex flex-col animate-in slide-in-from-right ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
            <Header title={selectedDetail.title} onBack={() => setSelectedDetail(null)} />
            <div className="p-6 flex flex-col items-center">
              <div className={`p-6 rounded-full ${selectedDetail.bg} mb-6 mt-10`}>
                <selectedDetail.icon size={64} />
              </div>
              <h2 className={`text-2xl font-bold text-center mb-4 ${textPrimary}`}>{selectedDetail.title}</h2>
              <p className={`text-center leading-relaxed mb-8 p-6 rounded-2xl border ${isDarkMode ? 'bg-gray-800 text-gray-300 border-gray-700' : 'bg-gray-50 text-gray-600 border-gray-100'}`}>
                {selectedDetail.content}
              </p>
              <button 
                onClick={() => {
                   triggerToast('Bagus! Aktivitas berhasil diselesaikan.');
                   setSelectedDetail(null);
                }}
                className="w-full py-4 bg-purple-500 hover:bg-purple-600 text-white font-bold rounded-2xl shadow-md transition-colors"
              >
                Selesaikan Aktivitas
              </button>
            </div>
          </div>
        )}

        <div className="p-6">
          <p className={`text-sm mb-6 p-3 rounded-xl border ${isDarkMode ? 'bg-purple-900/20 border-purple-800 text-purple-300' : 'bg-purple-50 border-purple-100 text-gray-500'}`}>
            <Brain size={16} className="inline mr-2 text-purple-500"/>
            AI menganalisis pola lelahmu dan menyarankan hal berikut:
          </p>
          
          <div className="space-y-4">
            {recs.map((item, i) => (
              <button 
                key={i} 
                onClick={() => setSelectedDetail(item)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl shadow-sm hover:shadow-md transition-all active:scale-95 text-left border ${cardBg}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${item.bg}`}>
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold ${textPrimary}`}>{item.title}</h4>
                    <p className={`text-xs mt-0.5 ${textSecondary}`}>{item.desc}</p>
                  </div>
                </div>
                <ChevronRight size={20} className={textSecondary} />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const BioEmotionScreen = () => (
    <div className={`min-h-screen pb-32 transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Header title="Health & Emotion" />
      <div className="p-6 space-y-6">
        <div className="bg-gradient-to-r from-rose-500 to-pink-500 rounded-3xl p-6 text-white flex justify-between items-center shadow-md">
           <div>
              <p className="text-xs text-rose-100 uppercase tracking-wider mb-1">Wearable Status</p>
              <p className="text-lg font-bold flex items-center gap-2">
                 <Heart size={20} className="fill-current animate-pulse"/>
                 98 BPM
              </p>
           </div>
           <div className="text-right">
              <p className="text-xs text-rose-100 uppercase tracking-wider mb-1">Stress Level</p>
              <p className="text-lg font-bold">73% (Tinggi)</p>
           </div>
        </div>

        <div>
          <h3 className={`text-base font-bold mb-3 ${textPrimary}`}>Bagaimana perasaanmu saat ini?</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'cemas', icon: '😰', label: 'Cemas', selected: true },
              { id: 'lelah', icon: '😮‍💨', label: 'Lelah' },
              { id: 'fomo', icon: '📱', label: 'FOMO' },
            ].map(mood => (
              <button 
                key={mood.id} 
                className={`flex flex-col items-center justify-center p-4 rounded-2xl transition-all ${mood.selected ? (isDarkMode ? 'bg-purple-900/40 border-2 border-purple-500 shadow-sm' : 'bg-purple-100 border-2 border-purple-400 shadow-sm') : (isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-100')}`}
              >
                <span className="text-3xl mb-1">{mood.icon}</span>
                <span className={`text-xs font-semibold ${mood.selected ? (isDarkMode ? 'text-purple-300' : 'text-purple-700') : textSecondary}`}>{mood.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={`p-4 rounded-2xl border ${isDarkMode ? 'bg-purple-900/20 border-purple-800' : 'bg-purple-50 border-purple-100'}`}>
           <h4 className={`text-sm font-bold mb-2 ${isDarkMode ? 'text-purple-400' : 'text-purple-800'}`}>Respons AI Adaptif:</h4>
           <p className={`text-sm mb-4 ${isDarkMode ? 'text-purple-300' : 'text-purple-700'}`}>Detak jantungmu naik dan kamu merasa cemas. Mari redakan sejenak.</p>
           <button className={`w-full flex items-center justify-center gap-2 p-3 rounded-xl font-bold shadow-sm transition-colors ${isDarkMode ? 'bg-gray-800 text-purple-400 hover:bg-gray-700' : 'bg-white text-purple-600 hover:bg-gray-50'}`}>
             <Play size={16} className="fill-current"/> Putar Audio Relaksasi
           </button>
        </div>
      </div>
    </div>
  );

  const SafetyGuardianScreen = () => {
    const [viewingDetail, setViewingDetail] = useState(false);

    if (viewingDetail) {
      return (
        <div className={`min-h-screen pb-32 transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
          <Header title="Laporan Detail Guardian" onBack={() => setViewingDetail(false)} />
          <div className="p-6">
            <h2 className={`text-lg font-bold mb-4 border-b pb-2 ${textPrimary} ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>Laporan Mingguan: Alya Putri</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className={`text-sm font-semibold mb-2 ${textSecondary}`}>Pola Tidur</h3>
                <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-indigo-900/20 border-indigo-800/50 text-indigo-300' : 'bg-indigo-50 border-indigo-100 text-indigo-800'}`}>
                  <p className="text-2xl font-bold mb-1">5.8 Jam <span className="text-sm font-normal">rata-rata</span></p>
                  <p className="text-xs">⚠️ Kurang dari batas sehat (8 jam). Aktivitas gadget malam hari sangat tinggi.</p>
                </div>
              </div>
              
              <div>
                <h3 className={`text-sm font-semibold mb-2 ${textSecondary}`}>Aplikasi Paling Banyak Digunakan</h3>
                <div className={`rounded-xl border overflow-hidden ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
                  <div className={`flex justify-between p-3 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}><span className={`font-medium text-sm ${textPrimary}`}>TikTok</span><span className={`text-sm ${textSecondary}`}>18 Jam / mgg</span></div>
                  <div className={`flex justify-between p-3 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}><span className={`font-medium text-sm ${textPrimary}`}>Instagram</span><span className={`text-sm ${textSecondary}`}>12 Jam / mgg</span></div>
                  <div className="flex justify-between p-3"><span className={`font-medium text-sm ${textPrimary}`}>Twitter (X)</span><span className={`text-sm ${textSecondary}`}>5 Jam / mgg</span></div>
                </div>
              </div>

              <div>
                <h3 className={`text-sm font-semibold mb-2 ${textSecondary}`}>Peringkat Kesehatan Mental (Estimasi AI)</h3>
                <div className={`w-full rounded-full h-4 mb-2 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  <div className="bg-orange-400 h-4 rounded-full" style={{width: '60%'}}></div>
                </div>
                <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Skor: 60/100. Risiko stres digital sedang. Disarankan intervensi komunikasi keluarga.</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={`min-h-screen pb-32 transition-colors duration-300 ${themeBg}`}>
        <Header title="Safety & Guardian" />
        <div className="p-6 space-y-6">
          
          {/* Guardian Part */}
          <div className={`rounded-3xl p-5 shadow-sm border ${cardBg}`}>
            <div className="flex items-center gap-3 mb-4">
               <div className={`w-12 h-12 rounded-full overflow-hidden border flex items-center justify-center ${isDarkMode ? 'bg-purple-900/30 border-purple-800' : 'bg-purple-100 border-purple-200'}`}>
                  <img 
                    src="https://via.placeholder.com/150/e9d5ff/9333ea?text=FOTO"
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
               </div>
               <div>
                 <h3 className={`text-base font-bold ${textPrimary}`}>Alya Putri</h3>
                 <p className={`text-xs ${textSecondary}`}>Remaja • 15 tahun</p>
               </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className={`p-3 rounded-xl border text-center ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-100'}`}>
                 <p className={`text-[10px] uppercase ${textSecondary}`}>Screen Time</p>
                 <p className={`font-bold ${textPrimary}`}>5j 13m</p>
              </div>
              <div className={`p-3 rounded-xl border text-center ${isDarkMode ? 'bg-orange-900/20 border-orange-800' : 'bg-orange-50 border-orange-100'}`}>
                 <p className={`text-[10px] uppercase ${isDarkMode ? 'text-orange-400' : 'text-orange-600'}`}>Risiko Scroll</p>
                 <p className={`font-bold ${isDarkMode ? 'text-orange-400' : 'text-orange-600'}`}>Sedang</p>
              </div>
            </div>
            <button onClick={() => setViewingDetail(true)} className={`w-full py-3 font-bold rounded-xl transition-colors text-sm ${isDarkMode ? 'bg-purple-900/40 text-purple-400 hover:bg-purple-900/60' : 'bg-purple-50 text-purple-600 hover:bg-purple-100'}`}>
              Lihat Detail Laporan AI
            </button>
          </div>

          {/* Emergency Part */}
          <div>
            <h3 className={`text-sm font-bold mb-3 flex items-center gap-2 ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}><Heart size={16}/> Mode Darurat Mental</h3>
            <div className="space-y-3">
              <button className={`w-full flex items-center justify-between p-4 border rounded-xl shadow-sm transition-colors group ${isDarkMode ? 'bg-gray-800 border-red-900/30 hover:bg-red-900/20' : 'bg-white border-red-100 hover:bg-red-50'}`}>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'bg-red-900/30 text-red-400 group-hover:bg-red-900/50' : 'bg-red-100 text-red-600 group-hover:bg-red-200'}`}>
                    <PhoneCall size={20} />
                  </div>
                  <div className="text-left">
                    <h4 className={`text-sm font-bold ${textPrimary}`}>Hubungi Hotline Bantuan</h4>
                    <p className={`text-xs font-medium ${textSecondary}`}>Tersedia 24/7 (Bebas Pulsa)</p>
                  </div>
                </div>
              </button>
              
              <button className={`w-full flex items-center justify-between p-4 border rounded-xl shadow-sm transition-colors ${isDarkMode ? 'bg-gray-800 border-blue-900/30 hover:bg-blue-900/20' : 'bg-white border-blue-100 hover:bg-blue-50'}`}>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-600'}`}>
                    <User size={20} />
                  </div>
                  <div className="text-left">
                    <h4 className={`text-sm font-bold ${textPrimary}`}>Konsultasi Counselor</h4>
                    <p className={`text-xs font-medium ${textSecondary}`}>Jadwalkan sesi online sekarang</p>
                  </div>
                </div>
              </button>
            </div>
          </div>

        </div>
      </div>
    );
  };

  const ProfileScreen = () => {
    // --- FITUR KONEKSI GELANG BLUETOOTH ---
    const handleConnectWearable = () => {
      if (wearableConnected) return; // Jika sudah terhubung, abaikan.
      
      setIsConnectingWearable(true);
      // Simulasi delay koneksi Bluetooth selama 1.5 detik
      setTimeout(() => {
        setIsConnectingWearable(false);
        setWearableConnected(true);
        triggerToast("Menghubungkan gelang berhasil!");
      }, 1500);
    };

    // --- FITUR EDIT FOTO PROFIL ---
    const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setProfileImage(reader.result);
          triggerToast("Foto profil berhasil diperbarui!");
        };
        reader.readAsDataURL(file); // Merender gambar lokal untuk preview
      }
    };

    return (
      <div className={`min-h-screen pb-32 transition-colors duration-300 ${themeBg}`}>
        <Header title="Profil Saya" showBack={false} />
        <div className="p-6">
          <div className={`rounded-3xl p-6 shadow-sm border flex flex-col items-center mb-6 ${cardBg}`}>
            
            {/* Bagian Foto Profil (Bisa Diklik untuk Edit) */}
            <div className="relative mb-4 group">
              <div 
                className={`w-24 h-24 rounded-full border-4 shadow-md overflow-hidden flex items-center justify-center cursor-pointer relative z-10 transition-colors ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-white bg-purple-200'}`}
                onClick={() => fileInputRef.current.click()}
              >
                <img 
                  src={profileImage}
                  alt="My Profile" 
                  className="w-full h-full object-cover"
                />
                {/* Efek Hover Kamera */}
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <Camera size={24} className="text-white" />
                </div>
              </div>
              <button 
                onClick={() => fileInputRef.current.click()}
                className="absolute bottom-0 right-0 p-2 bg-purple-500 text-white rounded-full shadow-lg hover:bg-purple-600 transition-transform hover:scale-110 z-20"
              >
                <Camera size={14}/>
              </button>
              {/* Input file tersembunyi (mendukung galeri & kamera) */}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageChange} 
                accept="image/*" 
                capture="user" // Opsional: mengarahkan ke kamera jika dibuka di HP
                className="hidden" 
              />
            </div>

            <h2 className={`text-xl font-bold ${textPrimary}`}>Pengguna PAUSEE</h2>
            <p className={`text-sm mb-4 ${textSecondary}`}>Level: Mindful Master</p>
            <div className="flex w-full gap-2">
              <button className="flex-1 py-2 bg-purple-500 text-white rounded-xl font-semibold text-sm shadow hover:bg-purple-600 transition-colors">Edit Profil</button>
              <button className={`p-2 rounded-xl transition-colors ${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}><Settings size={20}/></button>
            </div>
          </div>

          <div className="space-y-3">
             {/* Tombol Hubungkan Gelang */}
             <button 
               onClick={handleConnectWearable}
               className={`w-full flex items-center justify-between p-4 border rounded-xl shadow-sm transition-all ${cardBg} hover:opacity-80`}
             >
               <div className="flex items-center gap-3">
                  <Activity size={20} className={wearableConnected ? "text-green-500" : "text-purple-500"}/>
                  <span className={`text-sm font-semibold ${textPrimary}`}>
                    {isConnectingWearable ? 'Menghubungkan...' : (wearableConnected ? 'Gelang Terhubung (Smartband)' : 'Hubungkan Gelang Bluetooth')}
                  </span>
               </div>
               {isConnectingWearable ? (
                 <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
               ) : wearableConnected ? (
                 <Check size={20} className="text-green-500" />
               ) : (
                 <ChevronRight size={16} className={textSecondary}/>
               )}
             </button>

             {/* Tombol Toggle Dark Mode dengan Slider */}
             <div className={`flex items-center justify-between p-4 border rounded-xl shadow-sm ${cardBg}`}>
                <div className="flex items-center gap-3">
                  <Moon size={20} className="text-purple-500" />
                  <span className={`text-sm font-semibold ${textPrimary}`}>Mode Gelap</span>
                </div>
                
                {/* Switch Geser Kiri/Kanan */}
                <div 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`w-14 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ease-in-out ${isDarkMode ? 'bg-purple-500' : 'bg-gray-300'}`}
                >
                  <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${isDarkMode ? 'translate-x-7' : 'translate-x-0'}`}></div>
                </div>
             </div>

             <button className={`w-full flex items-center justify-between p-4 border rounded-xl shadow-sm hover:opacity-80 ${cardBg}`}>
               <div className="flex items-center gap-3">
                  <Shield size={20} className="text-purple-500"/>
                  <span className={`text-sm font-semibold ${textPrimary}`}>Privasi & Keamanan Data</span>
               </div>
               <ChevronRight size={16} className={textSecondary}/>
             </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    // Membungkus seluruh aplikasi agar efek Dark Mode berjalan optimal secara global
    <div className={`max-w-md mx-auto h-screen shadow-2xl overflow-hidden relative font-sans transition-colors duration-300 ${isDarkMode ? 'dark bg-gray-900' : 'bg-gray-100'}`}>
      
      {/* Pop-up Toast Notification Global */}
      {showToast && (
        <div className="absolute top-10 left-1/2 transform -translate-x-1/2 z-50 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-4">
          <Check size={18} />
          <span className="text-sm font-bold whitespace-nowrap">{showToast}</span>
        </div>
      )}

      <div className={`h-full overflow-y-auto no-scrollbar transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
        {currentScreen === 'home' && <HomeScreen />}
        {currentScreen === 'detector' && <DetectorScreen />}
        {currentScreen === 'intervention' && <InterventionScreen />}
        {currentScreen === 'bio_emotion' && <BioEmotionScreen />}
        {currentScreen === 'blockchain_analytics' && <BlockchainAnalyticsScreen />}
        {currentScreen === 'focus' && <FocusScreen />}
        {currentScreen === 'recommendation' && <RecommendationScreen />}
        {currentScreen === 'safety' && <SafetyGuardianScreen />}
        {currentScreen === 'profile' && <ProfileScreen />}
      </div>
      
      {/* Persisted Bottom Navigation */}
      <div className={`absolute bottom-0 w-full border-t px-6 py-3 flex justify-around items-center pb-safe z-30 shadow-[0_-5px_15px_rgba(0,0,0,0.05)] transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
          <button 
            onClick={() => navigateTo('home', 'home')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-purple-500' : (isDarkMode ? 'text-gray-500 hover:text-purple-400' : 'text-gray-400 hover:text-purple-400')}`}
          >
              <Activity size={24} className={activeTab === 'home' ? (isDarkMode ? 'fill-purple-900' : 'fill-purple-100') : ''}/>
              <span className="text-[10px] font-bold">Beranda</span>
          </button>
          <button 
            onClick={() => navigateTo('blockchain_analytics', 'stats')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'stats' ? 'text-purple-500' : (isDarkMode ? 'text-gray-500 hover:text-purple-400' : 'text-gray-400 hover:text-purple-400')}`}
          >
              <BarChart2 size={24} className={activeTab === 'stats' ? (isDarkMode ? 'fill-purple-900' : 'fill-purple-100') : ''}/>
              <span className="text-[10px] font-bold">Statistik</span>
          </button>
          <button 
             onClick={() => navigateTo('profile', 'profile')}
             className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'profile' ? 'text-purple-500' : (isDarkMode ? 'text-gray-500 hover:text-purple-400' : 'text-gray-400 hover:text-purple-400')}`}
          >
              <User size={24} className={activeTab === 'profile' ? (isDarkMode ? 'fill-purple-900' : 'fill-purple-100') : ''}/>
              <span className="text-[10px] font-bold">Profil</span>
          </button>
      </div>
    </div>
  );
};

export default PauseeApp;