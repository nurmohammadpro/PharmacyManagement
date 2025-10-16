import { useId } from 'react';

export const useSidebarMenuItems = () => {
  const prefix = useId();

  const sidebarMmenus = [
    {
      id: `${prefix}-dashboard`,
      label: 'Dashboard',
      path: '/dashboard',
    },
    {
      id: `${prefix}-inventory`,
      label: 'Inventory',
      path: '/inventory',
      submenu: [
        { id: `${prefix}-medicinelist`, label: 'List of Medicines', path: '/medicinelist' },
        { id: `${prefix}-medicinegroup`, label: 'Medicine Group', path: '/medicinegroup' },
      ],
    },
    {
      id: `${prefix}-reports`,
      label: 'Reports',
      path: '/reports',
    },
    {
      id: `${prefix}-settings`,
      label: 'Settings',
      path: '/settings',
    },
  ];

  return sidebarMmenus;
};

export const sidebarMenuItems = useSidebarMenuItems;
