'use client';

import { UseFormRegister, FieldError } from 'react-hook-form';

interface FormInputProps {
  label: string;
  name: string;
  type?: 'text' | 'email' | 'tel' | 'number' | 'textarea' | 'select' | 'boolean' | 'date';
  register: UseFormRegister<any>;
  error?: FieldError;
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

export default function FormInput({
  label,
  name,
  type = 'text',
  register,
  error,
  placeholder,
  options,
  required = false
}: FormInputProps) {
  const baseClasses = "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all";
  const errorClasses = error ? "border-red-500" : "border-gray-300";
  
  return (
    <div className="mb-4">
      {type === 'boolean' ? (
        <div className="flex items-start gap-3">
          <label htmlFor={name} className="relative inline-flex items-center cursor-pointer mt-1">
            <input
              type="checkbox"
              {...register(name)}
              id={name}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-300 dark:bg-gray-600 peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
          </label>
          <div className="flex-1">
            <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
              {label}
            </label>
            {error && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {error.message}
              </p>
            )}
          </div>
        </div>
      ) : (
        <>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
          
          {type === 'textarea' ? (
        <textarea
          {...register(name)}
          placeholder={placeholder}
          className={`${baseClasses} ${errorClasses} min-h-[100px] dark:bg-gray-800 dark:text-white`}
        />
      ) : type === 'select' && options ? (
        <select
          {...register(name)}
          className={`${baseClasses} ${errorClasses} dark:bg-gray-800 dark:text-white`}
        >
          <option value="">Select an option</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          {...register(name)}
          placeholder={placeholder}
        className={`${baseClasses} ${errorClasses} dark:bg-gray-800 dark:text-white`}
      />
          )}
          
          {error && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {error.message}
            </p>
          )}
        </>
      )}
    </div>
  );
}

