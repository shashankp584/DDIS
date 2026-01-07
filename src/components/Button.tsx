import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary' }) => {
  const baseStyles = 'px-6 py-3 font-bold rounded-lg shadow-md transition-transform transform hover:scale-105';

  const styles = {
    primary: 'bg-primary text-white hover:bg-blue-700',
    secondary: 'bg-secondary text-primary hover:bg-yellow-400',
  };

  return (
    <button onClick={onClick} className={`${baseStyles} ${styles[variant]}`}>
      {children}
    </button>
  );
};

export default Button;
