export const sidebarMenuItems = () => {
  return [
    {
      id: Date.now().toString(),
      label: 'Dashboard',
      path: '/dashboard',
    },
    {
      id: Date.now().toString(),
      label: 'Inventory',
      path: '/inventory',
      submenu: [
        { id: Date.now().toString(), label: 'List of Medicines', path: '/medicinelist' },
        { id: Date.now().toString(), label: 'Medicine Group', path: '/medicinegroup' },
      ],
    },
    {
      id: Date.now().toString(),
      label: 'Reports',
      path: '/reports',
    },
    {
      id: Date.now().toString(),
      label: 'Settings',
      path: '/settings',
    },
  ];
};
