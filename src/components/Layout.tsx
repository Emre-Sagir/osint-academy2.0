import { NavLink, Outlet } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Camera,
  Flame,
  LayoutDashboard,
  LogOut,
  Radar,
  Settings,
  Trophy,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Layout() {
  const { user, signOut } = useAuth();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition whitespace-nowrap ${
      isActive
        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 shadow-sm shadow-emerald-950/50'
        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white border border-transparent'
    }`;

  const xpIntoLevel = (user?.xp ?? 0) % 150;
  const levelPct = Math.round((xpIntoLevel / 150) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 cyber-grid">
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <NavLink to="/" className="flex items-center gap-2.5 group shrink-0 whitespace-nowrap">
              <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/15 border border-emerald-500/35 text-emerald-400 group-hover:scale-105 transition">
                <Radar className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold tracking-tight text-slate-100 block leading-none">
                  OSINT Akademi
                </span>
                <span className="text-[10px] font-mono text-emerald-400 block mt-0.5">
                  İstihbarat &amp; Vaka Merkezi
                </span>
              </div>
            </NavLink>

            <nav className="hidden lg:flex items-center gap-1">
              <NavLink to="/" end className={navLinkClass}>
                <LayoutDashboard className="w-3.5 h-3.5" />
                Vakalar
              </NavLink>
              <NavLink to="/library" className={navLinkClass}>
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                Eğitim Kütüphanesi
              </NavLink>
              <NavLink to="/arcade" className={navLinkClass}>
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                Tatbikat &amp; Araçlar
              </NavLink>
              <NavLink to="/exif-lab" className={navLinkClass}>
                <Camera className="w-3.5 h-3.5" />
                EXIF Lab
              </NavLink>
              <NavLink to="/leaderboard" className={navLinkClass}>
                <Trophy className="w-3.5 h-3.5" />
                Liderlik
              </NavLink>
              <NavLink to="/settings" className={navLinkClass}>
                <Settings className="w-3.5 h-3.5" />
                Ayarlar
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {user && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 whitespace-nowrap">
                <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-100 leading-none">
                      {user.username}
                    </p>
                    <span className="text-[10px] font-mono text-emerald-400">
                      Lv.{user.level}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="w-16 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                        style={{ width: `${levelPct}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">{user.xp} XP</span>
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => void signOut()}
              className="p-2 rounded-xl bg-slate-900 hover:bg-rose-500/15 text-slate-400 hover:text-rose-300 border border-slate-800 transition cursor-pointer"
              title="Çıkış Yap"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobil & Tablet menü */}
        <nav className="lg:hidden flex items-center gap-1 px-4 pb-2.5 overflow-x-auto">
          <NavLink to="/" end className={navLinkClass}>
            <LayoutDashboard className="w-3.5 h-3.5" />
            Vakalar
          </NavLink>
          <NavLink to="/library" className={navLinkClass}>
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            Kütüphane
          </NavLink>
          <NavLink to="/arcade" className={navLinkClass}>
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            Tatbikat
          </NavLink>
          <NavLink to="/exif-lab" className={navLinkClass}>
            <Camera className="w-3.5 h-3.5" />
            EXIF Lab
          </NavLink>
          <NavLink to="/leaderboard" className={navLinkClass}>
            <Trophy className="w-3.5 h-3.5" />
            Liderlik
          </NavLink>
          <NavLink to="/settings" className={navLinkClass}>
            <Settings className="w-3.5 h-3.5" />
            Ayarlar
          </NavLink>
        </nav>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        <Outlet />
      </main>

      <footer className="border-t border-slate-800/70 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>OSINT Akademi · Açık Kaynak İstihbarat Eğitim Platformu</span>
          <span>
            Geliştirici: <strong className="text-slate-200">Hanefi Emre Sağır</strong> · Arka Yüz
            Yazılım Geliştirme
          </span>
        </div>
      </footer>
    </div>
  );
}
