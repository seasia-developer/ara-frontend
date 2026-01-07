import { NavLink } from 'react-router-dom';

const PageNotFound: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh]">
      <h1 className="text-xl md:text-2xl lg-text-4xl font-bold text-gray-800 dark:text-[#CCD4DF]">
        404 - Page Not Found
      </h1>
      <p className="text-sm md:text-md lg:text-lg text-gray-600 text-center dark:text-[#CCD4DF]">
        Sorry, the page you are looking for does not exist.
        <NavLink to={'/'} className="text-center ">
          <button>Click Here to Go Back</button>
        </NavLink>
      </p>
    </div>
  );
};

export default PageNotFound;
