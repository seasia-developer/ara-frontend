
import { Navigate, useLocation } from 'react-router-dom';
import ErrorBoundary from '../components/errorBoundary/ErrorBoundary';
import MainLayout from '../components/component/layout/DashboardLayout';
import { JSX } from 'react';
import { getUserdetails } from '../utils/userUtils/userUtils';

export const getToken = () => {
    const token = localStorage.getItem('auth_token');
    return {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
};
export const clearLocalStorage = () => {
    return localStorage.clear();
};


export const ProtectedRoleRoute = ({
    allowedRoles,
    element,
}: {
    allowedRoles: string[];
    element: JSX.Element;
}) => {
    const { isAuthenticated, role }:any = getUserdetails();

    const location = useLocation();
    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (allowedRoles?.length && !allowedRoles.includes(role) && !allowedRoles.includes("All")) {
        return <Navigate to="/unauthorized" replace />;
    }

    return (
        <ErrorBoundary>
            <MainLayout>{element}</MainLayout>
        </ErrorBoundary>
    );
};
export const ProtectedRoute = () => {
    const { isAuthenticated } = getUserdetails();
    // const { onboarding_complete } = { onboarding_complete: true }

    return (
        <ErrorBoundary>
            {isAuthenticated ? (
                <Navigate to={"/"} replace={true} />
            ) : (
                <Navigate to="/login" replace={true} />
            )}
        </ErrorBoundary>
    );
};
export const ProtectedRouteCheck = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const { isAuthenticated, role } = getUserdetails();

    if (isAuthenticated) {
        return role === 'ARA Grievance Officer'
            ? <Navigate to="/review-overview" replace />
            : <Navigate to="/" replace />;
    }

    return <>{children}</>;
};
