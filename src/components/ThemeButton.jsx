const ThemeButton = ({ label, type, onClick, className, variant = 'default' }) => {
  const baseClasses =
    'transition-colors duration-200 cursor-pointer flex items-center justify-center';

  const variants = {
    default:
      'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-md px-4 py-2',
    round:
      'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-full w-10 h-10', // Square with rounded-full
    icon: 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-full p-2', // For icon buttons
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className || ''}`}
    >
      {label}
    </button>
  );
};

export default ThemeButton;
