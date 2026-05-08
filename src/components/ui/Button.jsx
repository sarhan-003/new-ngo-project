import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Button = ({ 
  children, 
  variant = 'primary', 
  className, 
  onClick, 
  type = 'button',
  disabled = false,
  as: Component = 'button',
  ...props 
}) => {
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/20',
    secondary: 'bg-navy text-white hover:bg-navy-dark shadow-lg shadow-navy/20',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    ghost: 'text-navy hover:bg-slate-100',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="inline-block"
    >
      <Component
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={cn(
          "px-6 py-3 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-center flex items-center justify-center gap-2",
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    </motion.div>
  );
};

export default Button;
