import { Link } from 'lucide-react';
import Button from './components/Button';
import Navbar from './components/Navbar';
import ThemeButton from './components/ThemeButton';
import ThemeToggle from './components/ThemeToggle';
import Input from './components/Input';
import Login from './components/Login';

const App = () => {
  return (
    <div className='w-full h-screen p-2 relative flex items-center justify-center'>
      <Navbar />
      <Login />
    </div>
  );
};

export default App;
