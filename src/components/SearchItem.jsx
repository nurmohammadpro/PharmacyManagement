import { useState } from 'react';
import { Search } from 'lucide-react';
import Input from './Input';

const SearchItem = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = e => {
    e.preventDefault();
  };
  return (
    <form
      onSubmit={handleSearch}
      className='flex items-center justify-between gap-2 flex-1 max-w-lg w-full border border-primary outline-none rounded-md p-2  focus:border-[var(--light-text-secondary)] focus:ring-2 focus:ring-primary-light transition-colors duration-200 bg-primary text-primary text-sm font-light'
    >
      <input
        placeholder='Search...'
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        type='text'
        className='flex-1 outline-none bg-transparent border-none focus:ring-primary-light transition-colors duration-200 text-primary text-sm font-light'
      />
      <button type='submit' className='cursor-pointer text-secondary'>
        <Search size={16} />
      </button>
    </form>
  );
};

export default SearchItem;
