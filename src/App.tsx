import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom';
import './App.css';
import { protectedRoutes, publicRoutes } from './routes/routesConfig';
import {
  ProtectedRoleRoute,
  ProtectedRoute,
  ProtectedRouteCheck,
} from './routes/protectedRoutes';
import 'react-datepicker/dist/react-datepicker.css';
import { Toaster } from 'react-hot-toast';

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        {publicRoutes?.map(({ path, element }) => (
          <Route
            key={path}
            path={path}
            element={<ProtectedRouteCheck>{element}</ProtectedRouteCheck>}
          />
        ))}

        {protectedRoutes?.map(({ path, element, roles }) =>
          roles?.length === 0 ? (
            <Route path="/" element={<ProtectedRoute />}>
              <Route key={path} path={path} element={element} />
            </Route>
          ) : (
            <Route
              key={path}
              path={path}
              element={
                <ProtectedRoleRoute allowedRoles={roles} element={element} />
              }
            />
          )
        )}
      </Route>
    ),
    {
      basename: '/araproject',
    }
  );

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
