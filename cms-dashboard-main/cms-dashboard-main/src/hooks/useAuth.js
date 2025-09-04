import AuthRepository from '../repository/AuthRepository';
import { toast } from 'react-toastify';
import { useDispatch } from "react-redux";
import { loginSuccess } from "../Store/auth/authSlice";
import { useState } from 'react';

export const useAuth = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    // const CaptchaGenerate = async () => {
    //     try {
    //         const response = await AuthRepository.generateCaptcha();

    //         if (response.status === 200) {
    //             toast.success(response.data?.message, { toastId: 'captcha-success' });
    //             return response;
    //         } else if (response.status === 401) {
    //             toast.warn(response.data?.message, { toastId: 'captcha-unauth' });
    //         } else {
    //             toast.warn("Unexpected captcha response", { toastId: 'captcha-unexpected' });
    //         }

    //         return response;

    //     } catch (error) {
    //         if (error.response) {
    //             toast.warn(error.response.data?.message || "Captcha error", { toastId: 'captcha-error' });
    //         } else {
    //             toast.error("A network error occurred. Please try again.", { toastId: 'captcha-network' });
    //         }

    //         console.error("CaptchaGenerate Error:", error);
    //         return null;
    //     }
    // };

    const CaptchaGenerate = async () => {
        try {
            const response = await AuthRepository.generateCaptcha();
            return response;
        } catch (error) {
            console.error("CaptchaGenerate Error:", error);
            return null;
        }
    };

    const getLogin = async (payload) => {
        try {
            const response = await AuthRepository.login(payload);

            if (response.status === 200) {
                const role = response.data?.role;
                const email = response.data?.email;
                const id = response.data?.id;
                dispatch(loginSuccess({ role, email, id }));
                toast.success(response.data?.message);
                return response;
            } else if (response.response?.status === 401) {
                toast.warn(response.response.data?.message);
            }
            return response;
        } catch (error) {
            if (error.response) {
                toast.warn(error.response.data?.message);
            } else {
                toast.error("An error occurred. Please try again.");
            }
            console.error(error);
        }
    };

    const getLogout = async () => {
        try {
            const response = await AuthRepository.logout();
            if (response.status === 200) {
                toast.success(response.data?.message);
                // setLoading(true);
                return response;

            } else if (response.response.status === 401) {
                toast.warn(response.response.data?.message);
            }
            return response;
        } catch (error) {
            if (error.response) {
                toast.warn(error.response.data?.message);
            } else {
                toast.error("An error occurred. Please try again.");
            }
            console.log(error);
        }
    };

    // Check user is login or not 
    const verify = async () => {
        try {
            const response = await AuthRepository.CheckUserIsLoginOrNot(); // API call
            if (response.status === 200) {
                const role = response.data?.role;
                const email = response.data?.email;
                const id = response.data?.id;
                dispatch(loginSuccess({ role, email, id }));
            } else {
                toast.warn(response.data?.message || "Session expired");
            }
        } catch (err) {
            console.log("Verify error:", err);
        } finally {
            setLoading(true);
        }
    };

    const forgotPassword = async (payload) => {
        try {
            const response = await AuthRepository.CheckUser(payload);
            if (response.status === 200) {
                toast.success(response.data?.message);
                return response
            } else {
                toast.warn(response.response.data?.message);
            }
        } catch (err) {
            console.log("Verify error:", err);
        } finally {
            setLoading(true);
        }
    };

    const resetPassword = async (token, payload) => {
        try {
            const response = await AuthRepository.resetPass(token, payload);
            if (response.status === 200) {
                toast.success(response.data?.message);
                return response
            } else {
                toast.warn(response.data?.message);
            }
        } catch (err) {
            console.log("Verify error:", err);
        } finally {
            setLoading(true);
        }
    };


    return { CaptchaGenerate, getLogin, getLogout, verify, forgotPassword, resetPassword, loading }
};

