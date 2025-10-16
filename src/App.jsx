import { Link } from 'lucide-react';
import Button from './components/Button';
import Navbar from './components/Navbar';

import Input from './components/Input';
import Login from './components/Login';
import SearchItem from './components/SearchItem';
import SidebarMenu from './components/SidebarMenu';

const App = () => {
  return (
    <div className='w-full h-screen p-2 relative flex items-center justify-center font-body'>
      <Navbar />
      <SidebarMenu />
    </div>
  );
};

export default App;
