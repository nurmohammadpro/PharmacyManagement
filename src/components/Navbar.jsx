import { BriefcaseMedical } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  return (
    <div className='absolute top-0 left-0 w-full h-16 flex items-center justify-between p-4 border-primary border-b'>
      <div className='flex items-center gap-2'>
        <BriefcaseMedical className='text-primary' size={24} />
        <p className='font-semibold text-primary'>Pharmacy Management</p>
      </div>
      <ThemeToggle />
    </div>
  );
};

export default Navbar;
