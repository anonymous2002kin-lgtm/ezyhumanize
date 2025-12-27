
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading, 
  className, 
  ...props 
}) => {
  const baseStyles = "px-8 py-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden";
  
  const variants = {
    primary: "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white hover:scale-[1.02] active:scale-95 shadow-lg shadow-cyan-500/20 border border-white/10",
    secondary: "bg-white/5 text-cyan-400 hover:bg-white/10 border border-cyan-500/30 hover:border-cyan-400 shadow-xl",
    outline: "bg-transparent border border-slate-700 text-slate-300 hover:border-slate-500 hover:bg-white/5"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <i className="fa-solid fa-circle-notch fa-spin"></i>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      )}
      {children}
    </button>
  );
};
