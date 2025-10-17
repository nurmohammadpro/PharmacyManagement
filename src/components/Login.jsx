import { useState } from 'react';
import Input from './Input';
import Button from './Button';
import { Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (email === '' || password === '') {
      alert('Please fill all the fields');
      return;
    }
    if (!email && password.length < 6) {
      alert('Email is required and password must be at least 6 characters');
      return;
    }
    setIsLoading(true);
  };

  return (
    <div className='flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8'>
      <div className='w-full max-w-md p-8 space-y-8 bg-primary border-primary border rounded-md shadow-sm dark:shadow-sm dark:border-primary'>
        <div className='text-center'>
          <h2 className='text-2xl text-primary mb-2'>
            <span className='text-amber-600'>Welcome Back</span>
            <br />
            <span className='text-sm text-secondary'>to the</span>
            <br />
            <span className='text-green-600 font-semibold'>Parmacy Management System</span>
          </h2>
        </div>
        <form onSubmit={handleSubmit} className='w-full flex flex-col gap-4'>
          <Input
            label='Email'
            placeholder='Enter your email'
            value={email}
            onChange={e => setEmail(e.target.value)}
            type='email'
            required
            disabled={isLoading}
          />
          <div className='relative'>
            <Input
              label='Password'
              placeholder='Enter your password'
              value={password}
              type={showPassword ? 'text' : 'password'}
              onChange={e => setPassword(e.target.value)}
              required
              disabled={isLoading}
              className='relative'
            />
            {showPassword ? (
              <EyeOff
                className='absolute right-2 transition ease-in-out duration-200 top-9 text-secondary '
                width={16}
                onClick={toggleShowPassword}
              />
            ) : (
              <Eye
                className='absolute right-2 transition ease-in-out duration-200 top-9 text-secondary'
                width={16}
                onClick={toggleShowPassword}
              />
            )}
          </div>
          <div className='w-full flex items-center justify-center'>
            <Button type='submit' disabled={isLoading} label='Login'>
              {isLoading ? 'Logging in...' : 'Login'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
