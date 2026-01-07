import { useEffect, useState, useRef } from 'react';
import PuffLoader from 'react-spinners/PuffLoader';

const LoadingImage = ({ src, alt, className, fallbackSrc, imageClass }: any) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const imgRef = useRef(new Image());

  useEffect(() => {
    if (!src) {
      setIsLoading(false);
      setError(true);
      return;
    }

    setIsLoading(true);
    setError(false);

    const img = imgRef.current;
    img.src = src;

    img.onload = () => setIsLoading(false);
    img.onerror = () => {
      setError(true);
      setIsLoading(false);
    };

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  return (
    <div className={`relative ${className} h-full`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 ">
          <PuffLoader color="#00AB9E" />
        </div>
      )}
      <img
        src={error ? fallbackSrc : src}
        alt={alt}
        className={`w-full h-full object-contain transition-opacity duration-300 ${imageClass}`}
        style={{ opacity: isLoading ? 0 : 1 }}
        draggable={false}
      />
    </div>
  );
};

export default LoadingImage;
