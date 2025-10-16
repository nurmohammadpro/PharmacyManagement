const Input = ({
  label,
  placeholder,
  value,
  type = 'text',
  onChange,
  disabled = false,
  required = false,
  error,
  className = '',
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={label} className='block text-sm font-medium text-gray-700 mb-2'>
          {label}
          {required && <span className='text-red-500 ml-1'>*</span>}
        </label>
      )}

      <input
        id={label}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${label}-error` : undefined}
        className={`w-full border border-primary bg-primary outline-none rounded-md p-2 hover:bg-primary-light focus:border-[var(--light-text-secondary)] focus:ring-2 focus:ring-primary-light transition-colors duration-200 text-primary text-sm font-light
          ${
            error
              ? 'border-red-500 bg-red-50 text-red-900'
              : 'hover:border-opacity-70 focus:ring-opacity-50'
          }
          ${disabled ? 'bg-primary-dark cursor-not-allowed opacity-60' : ''}
        `}
      />

      {error && (
        <p id={`${label}-error`} className='mt-1 text-sm text-red-600' role='alert'>
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
