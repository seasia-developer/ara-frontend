import PuffLoader from 'react-spinners/PuffLoader';

const ImgLoader = () => {
  return (
    <div className="w-full h-64 flex items-center justify-center bg-gray-200 absolute">
      <PuffLoader color="green" />
    </div>
  );
};

export default ImgLoader;
