import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import SidebarMenu from './components/SidebarMenu';
import Login from './components/Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import MedicineList from './pages/MedicineList';
import MedicineGroup from './pages/MedicineGroup';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import { AuthProvider } from './contexts/AuthContext';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className='w-full h-screen p-2 relative flex items-center justify-center font-body'>
          <Navbar />
          <SidebarMenu />
          <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/inventory' element={<Inventory />} />
            <Route path='/medicinelist' element={<MedicineList />} />
            <Route path='/medicinegroup' element={<MedicineGroup />} />
            <Route path='/reports' element={<Reports />} />
            <Route path='/settings' element={<Settings />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
