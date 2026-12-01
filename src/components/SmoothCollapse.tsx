import React from 'react';

interface SmoothCollapseProps {
  isOpen: boolean;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

export const SmoothCollapse: React.FC<SmoothCollapseProps> = ({
  isOpen,
  children,
  className = '',
  innerClassName = ''
}) => {
  return (
    <div
      aria-hidden={!isOpen}
      data-collapse-open={isOpen ? 'true' : 'false'}
      className={`cc-smooth-collapse ${isOpen ? 'is-open' : ''} ${className}`}
    >
      <div className={`cc-smooth-collapse-inner ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
};
