import { useState } from 'react';
import { EllipsisVertical, User, ChevronDown, ChevronRight } from 'lucide-react';
import { useSidebarMenuItems } from '../utils/sidebarData.js';
import Button from './Button.jsx';

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

const SidebarMenu = () => {
  const sidebarMenus = useSidebarMenuItems();
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [expandedMenus, setExpandedMenus] = useState({});
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleSubmenu = menuId => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuId]: !prev[menuId],
    }));
  };

  return (
    <>
      {isLoggedIn && (
        <div className='absolute w-59 h-screen bg-primary left-0'>
          <div className='flex flex-col justify-between h-full'>
            <div className='mt-16 p-4 bg-primary-light flex flex-col'>
              {/* User info section */}
              <div className='flex items-center justify-between'>
                <div className='flex items-center justify-center gap-2'>
                  <div className='rounded-full border border-primary p-2'>
                    <User className='text-primary' />
                  </div>
                  <div className='flex flex-col'>
                    <h4 className='text-md font-medium text-primary'>User</h4>
                    <p className='text-xs text-secondary font-light'>Designation</p>
                  </div>
                </div>
                <div className='p-1 cursor-pointer text-secondary'>
                  <EllipsisVertical />
                </div>
              </div>

              {/* Menu Items */}
              <div className='mt-6'>
                {sidebarMenus.map(menu => (
                  <div key={menu.id} className='mb-1 text-sm'>
                    <div
                      className={`p-2 hover:bg-primary-light rounded cursor-pointer transition-colors flex items-center justify-between ${
                        menu.submenu ? 'group' : ''
                      }`}
                      onClick={() => {
                        if (menu.submenu) {
                          toggleSubmenu(menu.id);
                        }
                      }}
                    >
                      <span className='text-primary '>{menu.label}</span>
                      {menu.submenu && (
                        <span className='text-primary transition-transform duration-200'>
                          {expandedMenus[menu.id] ? (
                            <ChevronDown size={16} />
                          ) : (
                            <ChevronRight size={16} />
                          )}
                        </span>
                      )}
                    </div>

                    {/* Animated Submenu */}
                    {menu.submenu && (
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          expandedMenus[menu.id] ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className=' mt-1'>
                          {menu.submenu.map(subItem => (
                            <div
                              key={subItem.id}
                              className='p-2 bg-primary-dark transition ease-in-out duration-200 rounded cursor-pointer text-sm font-light'
                              onClick={e => {
                                e.stopPropagation(); // Prevent parent click
                                // navigate(subItem.path);
                              }}
                            >
                              <span className='text-primary text-sm font-light'>
                                {subItem.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className='px-2 py-4 bg-primary-dark'>
              <Button label='Logout' onClick={handleLogout} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SidebarMenu;
