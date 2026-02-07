import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CTAButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: boolean;
  className?: string;
}

export default function CTAButton({ 
  children, 
  href, 
  onClick,
  variant = 'primary',
  size = 'md',
  icon = false,
  className = ''
}: CTAButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center gap-2 font-bold uppercase tracking-widest transition-all duration-300 group';
  
  const variantClasses = {
    primary: 'bg-gps-gold text-black hover:bg-white',
    secondary: 'bg-white text-black hover:bg-gps-gold',
    outline: 'border border-white/30 text-white hover:bg-white hover:text-black',
  };
  
  const sizeClasses = {
    sm: 'px-6 py-2 text-xs',
    md: 'px-8 py-3 text-sm',
    lg: 'px-10 py-4 text-sm',
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const content = (
    <>
      {children}
      {icon && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
    </>
  );

  if (href) {
    if (href.startsWith('http')) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {content}
        </a>
      );
    }
    return (
      <Link to={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
