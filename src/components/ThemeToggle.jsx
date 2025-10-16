import { useTheme } from '../hooks/useTheme';
import Button from './Button';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  return (
    <div className='p-4 cursor-pointer rounded-full'>
      <Button
        className={`transition-colors duration-200 ${
          isDark
            ? 'bg-blend-darken text-[var(--light-border)]'
            : 'bg-blend-lighten text-[var(--dark-border)]'
        }`}
        label={isDark ? <Sun strokeWidth={1} /> : <Moon strokeWidth={1} />}
        onClick={toggleTheme}
      />
    </div>
  );
};

export default ThemeToggle;
