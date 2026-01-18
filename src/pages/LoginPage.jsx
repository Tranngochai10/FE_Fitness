import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Eye, EyeOff } from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login logic
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/staff');
    }
  };

  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-[#0a0a0a] font-display text-white selection:bg-[#77ff33] selection:text-black">
      {/* Left Side: Hero Image Section (Hidden on Mobile) */}
      <div className="relative hidden lg:flex lg:w-1/2 xl:w-3/5 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center grayscale contrast-125 scale-105" 
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBv1kt3Z7DWRMUhaLH4QaKqO5EJO20e7pRCeiQeVNFTm5yLNNB-BJbIkumIsbyt7Bszk6UQ30A-HQb-EbwzzhIUCyaDdy6nUVFyn3l2yu9N_ewpyS9K6ZWYz0Mi1idxjvwPLAPYktgsFoON8wPu1jebRxTpOVJg6fIS_yRPoaoWOoSGp-GUtFljstole52ShBb_Qwx7zoiEXHY-gsWZouImpbpb240QnKP1tTLQTkBLB7vDxOeMigLlASWeKKkAH4xCqGNwlETn3HBU")' }}
        ></div>
        
        {/* Brand Color Wash Overlay */}
        <div className="absolute inset-0 bg-[#77ff33]/10 mix-blend-multiply"></div>
        {/* Gradients for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0a] opacity-50"></div>
        
        {/* Floating Branding/Quote */}
        <div className="relative z-10 flex flex-col justify-end p-16 w-full h-full">
          <div className="flex items-center gap-3 mb-6">
            <div className="size-8 text-[#77ff33]">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
              </svg>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white uppercase italic">Elite Gym</h2>
          </div>
          <h3 className="text-6xl xl:text-8xl font-black leading-[0.9] tracking-tighter text-white uppercase max-w-lg">
            Build <br/><span className="text-[#77ff33]">Unstoppable</span> <br/>Momentum
          </h3>
        </div>
      </div>

      {/* Right Side: Login Form Section */}
      <div className="relative flex w-full lg:w-1/2 xl:w-2/5 flex-col bg-[#0a0a0a] px-6 py-12 sm:px-12 lg:px-20 justify-center">
        {/* Back to Home Button */}
        {/* <button 
          onClick={() => navigate('/')} 
          className="absolute top-8 left-6 sm:left-12 lg:left-20 group flex items-center text-xs font-bold text-white/50 hover:text-[#77ff33] transition-colors uppercase tracking-widest z-20"
        >
          <span className="material-symbols-outlined mr-2 text-lg group-hover:-translate-x-1 transition-transform">arrow_back</span>
          Home
        </button> */}

        <a 
          href="/" 
          className="absolute top-8 left-6 sm:left-12 lg:left-20 group flex items-center text-xs font-bold text-white/50 hover:text-[#77ff33] transition-colors uppercase tracking-widest z-20"
        >
          <svg className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Home
        </a>

        <div className="mx-auto w-full max-w-md">
          {/* Mobile Logo (Visible only on small screens) */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="size-6 text-[#77ff33]">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
              </svg>
            </div>
            <span className="text-xl font-bold uppercase tracking-tight">Elite Gym</span>
          </div>

          <div className="mb-10">
            <h1 className="text-4xl font-black uppercase tracking-tighter text-white sm:text-5xl">
              Access <span className="text-[#77ff33]">The Forge</span>
            </h1>
            <p className="mt-4 text-sm font-medium text-white/50 uppercase tracking-widest">
              Welcome back, Athlete. Enter your vitals to continue.
            </p>
          </div>

          {/* Role Selection (Custom addition for app functionality) */}
          <div className="mb-8 grid grid-cols-2 gap-4 p-1 bg-[#1a1a1a] rounded-lg border border-white/10">
            <button
              onClick={() => setRole('admin')}
              className={`py-2 rounded px-4 text-xs font-bold uppercase tracking-wider transition-all ${
                role === 'admin' 
                ? 'bg-[#77ff33] text-black shadow-lg shadow-[#77ff33]/20' 
                : 'text-white/50 hover:text-white'
              }`}
            >
              Admin Access
            </button>
            <button
              onClick={() => setRole('staff')}
              className={`py-2 rounded px-4 text-xs font-bold uppercase tracking-wider transition-all ${
                role === 'staff' 
                ? 'bg-[#77ff33] text-black shadow-lg shadow-[#77ff33]/20' 
                : 'text-white/50 hover:text-white'
              }`}
            >
              Staff Access
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Username/Email Field */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-widest text-white/70 px-1">
                {role === 'admin' ? 'Admin ID' : 'Staff ID / Email'}
              </label>
              <div className="relative">
                <input 
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg h-14 px-4 text-white focus:border-[#77ff33] focus:ring-1 focus:ring-[#77ff33]/30 transition-all outline-none placeholder:text-white/20" 
                  placeholder={role === 'admin' ? 'admin' : 'staff@elitegym.com'}
                  type="text"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-bold uppercase tracking-widest text-white/70">Password</label>
                <a className="text-[10px] font-bold uppercase tracking-wider text-[#77ff33] hover:underline" href="#">Forgot?</a>
              </div>
              <div className="relative flex items-stretch rounded-lg bg-[#1a1a1a] border border-white/10 focus-within:border-[#77ff33] focus-within:ring-1 focus-within:ring-[#77ff33]/30 transition-all">
                <input 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-transparent border-none rounded-lg h-14 px-4 text-white focus:ring-0 outline-none placeholder:text-white/20" 
                  placeholder="••••••••" 
                  type={showPassword ? "text" : "password"}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="flex items-center justify-center px-4 text-white/30 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center px-1">
              <input 
                className="h-4 w-4 rounded border-white/10 bg-[#1a1a1a] text-[#77ff33] focus:ring-[#77ff33] focus:ring-offset-[#0a0a0a] cursor-pointer transition-all" 
                id="remember-me" 
                name="remember-me" 
                type="checkbox"
              />
              <label className="ml-3 text-xs font-bold uppercase tracking-wider text-white/50 cursor-pointer select-none" htmlFor="remember-me">Stay Signed In</label>
            </div>

            {/* Login Button */}
            <button 
              className="w-full group relative flex items-center justify-center h-14 bg-[#77ff33] text-black font-black uppercase tracking-widest rounded-lg hover:shadow-[0_0_20px_rgba(119,255,51,0.4)] transition-all active:scale-[0.98]" 
              type="submit"
            >
              <span className="truncate">Authorize Session</span>
              <span className="material-symbols-outlined ml-2 text-xl font-bold group-hover:translate-x-1 transition-transform">bolt</span>
            </button>


            
          </form>

          {/* Social Login Divider */}
          <div className="relative my-10">
            <div aria-hidden="true" className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
              <span className="bg-[#0a0a0a] px-4 text-white/30">Or Connect Via</span>
            </div>
          </div>

          {/* Footer Link */}
          <p className="mt-10 text-center text-sm font-medium text-white/40">
            For support contact system administrator
          </p>
        </div>

        {/* Subtle Decorative Element */}
        <div className="fixed bottom-0 right-0 p-8 opacity-5 select-none pointer-events-none overflow-hidden">
          <div className="text-[120px] font-black leading-none tracking-tighter text-white whitespace-nowrap">ELITE</div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;