import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const ThemeSwitchButton = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      className={`cursor-pointer p-1 rounded-full transition ease-in-out duration-300 ${
        isDark
          ? 'bg-blend-darken text-[var(--light-border)] border border-[var(--light-border)] opacity-70 hover:opacity-100'
          : 'bg-blend-lighten text-[var(--dark-border)] border border-[var(--dark-border)] opacity-70 hover:opacity-100'
      }`}
      onClick={toggleTheme}
    >
      {isDark ? <Sun /> : <Moon />}
    </button>
  );
};

export default ThemeSwitchButton;
