import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../hooks/useAuth";
import { useEffect, useState } from "react";
import Loading from "../Component/ExtraPages/Loading";

const ProtectedRoutes = ({ children }) => {
    const { isAuthenticated, role, id } = useSelector((state) => state.auth);
    const [delayComplete, setDelayComplete] = useState(false);

    const { verify, loading } = useAuth();

    useEffect(() => {
        verify();
    }, [loading]);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setDelayComplete(true);
        }, 200);

        return () => clearTimeout(timeout);
    }, [loading]);

    if (!delayComplete) {
        return (
            <div >
                <Loading />
            </div>
        );
    }

    if (loading && !isAuthenticated && role === null) {
        return <Navigate to='/login' replace />
    }

    return children;
};

export default ProtectedRoutes;
