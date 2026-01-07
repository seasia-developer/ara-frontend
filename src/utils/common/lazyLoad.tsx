import { Suspense } from 'react';
import FullScreenLoader from '../../components/loader/FullScreenLoader';
import ErrorBoundary from '../../components/errorBoundary/ErrorBoundary';

const LazyLoad = (Component: React.FC) => (
  <ErrorBoundary>
    <Suspense fallback={<FullScreenLoader />}>
      <Component />
    </Suspense>
  </ErrorBoundary>
);

export default LazyLoad;
