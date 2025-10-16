const Button = ({ label, type, width, onClick }) => {
  return (
    <button
      className='bg-primary hover:bg-primary-dark border border-primary text-primary px-4 py-2 rounded transition duration-300 ease-in-out cursor-pointer'
      type={type}
      onClick={onClick}
      style={{ width: width || '100%' }}
    >
      {label}
    </button>
  );
};

export default Button;
