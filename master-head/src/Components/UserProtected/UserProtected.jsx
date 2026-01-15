import React, { useContext, useEffect } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { CartContext } from '../CartContext/CartContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, setUser } = useContext(CartContext);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            const checkUserStatus = async () => {
                try {
                    const response = await axios.get(`http://localhost:5298/api/user/profile`);

                    const freshUserData = response.data.data;

                    if (freshUserData.status === 'Inactive') {
                        toast.warn("Your account has been deactivated by admin.");
                        localStorage.removeItem('user');
                        localStorage.removeItem('token');
                        setUser(null);
                        navigate('/login');
                    }
                } catch (error) {
                    if (error.response?.status === 401) {
                        localStorage.removeItem('user');
                        localStorage.removeItem('token');
                        setUser(null);
                        navigate('/login');
                    }
                }
            };

            checkUserStatus();
        }
    }, [location, user, setUser, navigate]);

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    const userRole = user.role;

    if (!allowedRoles.includes(userRole)) {
        const redirectTo = userRole === 'Admin' ? '/admin' : '/';
        return <Navigate to={redirectTo} replace />;
    }

    return children;
};

export default ProtectedRoute;