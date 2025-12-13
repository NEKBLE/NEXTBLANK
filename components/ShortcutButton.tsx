import React from 'react';

interface ShortcutButtonProps {
  href: string;
  'aria-label': string;
  title: string;
  children: React.ReactNode;
}

const ShortcutButton: React.FC<ShortcutButtonProps> = ({ href, children, ...props }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-200/80 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-300/80 dark:hover:bg-white/20 transition-colors"
      {...props}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </a>
  );
};

export default ShortcutButton;