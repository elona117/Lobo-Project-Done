import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'white' | 'ghost';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  type = 'button',
  icon
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95";
  
  const variants = {
    primary: "bg-gradient-to-r from-lobo-accent to-lobo-gold text-white hover:shadow-lg hover:shadow-orange-500/30 focus:ring-amber-500 border border-transparent",
    secondary: "bg-lobo-navy text-white hover:bg-slate-800 focus:ring-slate-700 shadow-lg shadow-slate-900/20 border border-transparent",
    outline: "bg-transparent border-2 border-slate-200 text-lobo-navy hover:border-lobo-navy hover:bg-lobo-navy hover:text-white focus:ring-lobo-navy",
    white: "bg-white text-lobo-navy hover:bg-slate-50 focus:ring-white shadow-lg shadow-slate-200/50 border border-slate-100",
    ghost: "bg-transparent text-slate-600 hover:text-lobo-navy hover:bg-slate-100 focus:ring-slate-200"
  };

  return (
    <button 
      type={type}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
      {icon && <span className="ml-1">{icon}</span>}
    </button>
  );
};

export default Button;