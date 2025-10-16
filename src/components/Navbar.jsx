import { BriefcaseMedical, Search } from 'lucide-react';
import ThemeSwitchButton from './ThemeSwithButton';
import { useEffect, useState } from 'react';
import Input from './Input';
import Button from './Button';
import SearchItem from './SearchItem';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const date = new Date();
    const formattedDate = date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    setCurrentDate(formattedDate);
  }, []);

  return (
    <div className='absolute top-0 left-0 w-full h-16 flex items-center justify-between p-4 border-primary z-100'>
      <Link to='/' className='flex items-center gap-2 cursor-pointer '>
        <BriefcaseMedical className='text-primary' size={24} />
        <p className='font-semibold text-primary'>Pharmacy Management</p>
      </Link>
      {isLoggedIn && (
        <div className='flex flex-1 px-4 items-center justify-between gap-4'>
          <SearchItem />
          <p className='text-sm font-light text-secondary'>{currentDate}</p>
        </div>
      )}
      <ThemeSwitchButton />
    </div>
  );
};

export default Navbar;
