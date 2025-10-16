import { EllipsisVertical, User } from 'lucide-react';

const SidebarMenu = () => {
  return (
    <div className='absolute w-59 h-screen bg-primary left-0 '>
      <div className='mt-16 p-4 bg- bg-primary-light'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center justify-center gap-2'>
            <div className='rounded-full border border-primary p-2'>
              <User />
            </div>
            <div className='flex flex-col'>
              <h4 className='text-md font-medium'>User</h4>
              <p className='text-xs text-secondary font-light'>Designation</p>
            </div>
          </div>
          <div className='p-1 cursor-pointer text-secondary'>
            <EllipsisVertical />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarMenu;
