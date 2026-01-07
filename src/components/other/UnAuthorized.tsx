import { useNavigate } from 'react-router-dom';

const UnAuthorized: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-[80vh] p-4">
      <div className="relative flex flex-col items-center justify-center w-full max-w-md mx-auto">
        <h1 className="text-xl md:text-2xl lg-text-4xl font-bold text-gray-800 mb-4 dark:text-[#CCD4DF]">
          Unauthorized
        </h1>
        <p className="text-sm md:text-md lg:text-lg text-gray-600 mb-8 text-center dark:text-[#CCD4DF]">
          You do not have permission to access this page.
        </p>
        <button
          className="bg-[#6AA7A3] hover:bg-opacity-30 text-white text-sm py-2 px-4 rounded-md focus:outline-none focus:shadow-outline"
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default UnAuthorized;
