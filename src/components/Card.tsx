import Link from 'next/link';
import { ReactNode } from 'react';

interface CardProps {
  title: string;
  description: string;
  href?: string;
  icon?: ReactNode;
  children?: ReactNode;
}

export default function Card({ title, description, href, icon, children }: CardProps) {
  const content = (
    <div className="flex flex-col h-full">
      {icon && (
        <div className="mb-4 text-blue-600 dark:text-blue-400">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow">
        {description}
      </p>
      {children}
    </div>
  );

  if (href) {
    return (
      <Link 
        href={href}
        className="block p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 h-full"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 h-full">
      {content}
    </div>
  );
}

