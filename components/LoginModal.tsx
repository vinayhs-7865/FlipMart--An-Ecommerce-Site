import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const { login } = useStore();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation
    if (!email || !password) return;
    if (!isLogin && !name) return;
    
    // Simulate API Auth
    const userName = isLogin ? (email.includes('@') ? email.split('@')[0] : email) : name;
    login(userName);
    onClose();
    
    // Reset form
    setEmail('');
    setPassword('');
    setName('');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full flex overflow-hidden min-h-[520px] max-h-[90vh]">
        {/* Left Side - Banner Info */}
        <div className="bg-primary text-white p-8 w-2/5 hidden md:flex flex-col justify-between relative overflow-hidden">
           <div className="z-10">
             <h2 className="text-3xl font-semibold mb-4">{isLogin ? 'Login' : "Looks like you're new here!"}</h2>
             <p className="text-gray-200 text-lg font-medium leading-normal">
               {isLogin 
                 ? 'Get access to your Orders, Wishlist and Recommendations' 
                 : 'Sign up with your mobile number to get started'}
             </p>
           </div>
           <div className="absolute bottom-10 left-8 z-10 bg-white/20 backdrop-blur-sm p-4 rounded-lg border border-white/30">
              <p className="text-xs font-bold uppercase tracking-wider mb-1">GenAI Powered</p>
              <p className="text-sm">Secure, Fast, & Personalized</p>
           </div>
           {/* Decorative circles */}
           <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500 rounded-full opacity-50"></div>
           <div className="absolute top-20 -left-10 w-20 h-20 bg-blue-400 rounded-full opacity-30"></div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-3/5 p-8 md:p-10 relative flex flex-col">
           <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors">
             <X size={24} />
           </button>

           <form onSubmit={handleSubmit} className="flex flex-col gap-5 mt-4 flex-1">
              {!isLogin && (
                 <div className="group relative">
                   <input 
                     type="text" 
                     required
                     className="w-full py-2 border-b-2 border-gray-300 focus:border-primary outline-none transition-colors bg-transparent pt-4 peer"
                     value={name}
                     onChange={e => setName(e.target.value)}
                   />
                   <label className={`absolute left-0 transition-all duration-200 pointer-events-none text-gray-500 ${name ? '-top-0 text-xs' : 'top-4 text-sm peer-focus:-top-0 peer-focus:text-xs peer-focus:text-primary'}`}>
                     Enter Name
                   </label>
                 </div>
              )}
              
              <div className="group relative">
                <input 
                  type="text" 
                  required
                  className="w-full py-2 border-b-2 border-gray-300 focus:border-primary outline-none transition-colors bg-transparent pt-4 peer"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
                <label className={`absolute left-0 transition-all duration-200 pointer-events-none text-gray-500 ${email ? '-top-0 text-xs' : 'top-4 text-sm peer-focus:-top-0 peer-focus:text-xs peer-focus:text-primary'}`}>
                  Enter Email/Mobile number
                </label>
              </div>

              <div className="group relative">
                <input 
                  type="password" 
                  required
                  className="w-full py-2 border-b-2 border-gray-300 focus:border-primary outline-none transition-colors bg-transparent pt-4 peer"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
                <label className={`absolute left-0 transition-all duration-200 pointer-events-none text-gray-500 ${password ? '-top-0 text-xs' : 'top-4 text-sm peer-focus:-top-0 peer-focus:text-xs peer-focus:text-primary'}`}>
                  Enter Password
                </label>
              </div>

              <div className="text-xs text-gray-500 mt-2">
                By continuing, you agree to FlipMart's <span className="text-primary cursor-pointer hover:underline">Terms of Use</span> and <span className="text-primary cursor-pointer hover:underline">Privacy Policy</span>.
              </div>

              <button type="submit" className="bg-[#fb641b] text-white py-3 rounded-sm font-bold shadow-md hover:bg-[#f05c16] transition transform active:scale-95">
                {isLogin ? 'Login' : 'Continue'}
              </button>

              <div className="text-center text-gray-400 text-sm">OR</div>
              
              <button type="button" className="bg-white border border-gray-300 text-gray-800 py-3 rounded-sm font-medium shadow-sm hover:bg-gray-50 transition">
                Request OTP
              </button>

              <div className="mt-auto text-center pt-4">
                <span 
                  className="text-primary font-bold cursor-pointer text-sm hover:underline"
                  onClick={() => setIsLogin(!isLogin)}
                >
                  {isLogin ? "New to FlipMart? Create an account" : "Existing User? Log in"}
                </span>
              </div>
           </form>
        </div>
      </div>
    </div>
  );
};