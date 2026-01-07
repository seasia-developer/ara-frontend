import { Route, Routes } from 'react-router-dom';
import { protectedRoutes, publicRoutes } from './routesConfig';
import { ProtectedRoleRoute, ProtectedRouteCheck } from './protectedRoutes';
import { getUserdetails } from '../utils/userUtils/userUtils';

const ConditionalRoutes = () => {
  const { isAuthenticated } = getUserdetails();

  return (
    <Routes>
      {isAuthenticated
        ? protectedRoutes?.map(({ path, element, roles }) =>
            roles?.length === 0 ? (
              <Route key={path} path={path} element={element} />
            ) : (
              <Route
                key={path}
                path={path}
                element={
                  <ProtectedRoleRoute allowedRoles={roles} element={element} />
                }
              />
            )
          )
        : publicRoutes?.map(({ path, element }) => (
            <Route
              key={path}
              path={path}
              element={<ProtectedRouteCheck>{element}</ProtectedRouteCheck>}
            />
          ))}
    </Routes>
  );
};

export default ConditionalRoutes;
