import Repository from "./Repository"

class AuthRepository {

    //Request to Captcha
    async generateCaptcha() {
        const response = await Repository.post('/auth/generatecaptcha')
            .then((response) => {
                return response;
            })
            .catch((error) => {
                console.log(error);
                return error;
            });
        return response;
    }

    // Request to login
    async login(payload) {
        const response = await Repository.post('/auth/login', payload)
            .then((response) => {
                return response
            }).catch((error) => {
                return error
            })
        return response
    }

    //Request to logout
    async logout() {
        const response = await Repository.post('/auth/logout')
            .then((response) => {
                return response
            }).catch((error) => {
                return error
            })
        return response
    }

    // Check user is login or not
    async CheckUserIsLoginOrNot() {
        const response = await Repository.post('/auth/verify')
            .then((response) => {
                return response
            }).catch((error) => {
                return error
            })
        return response
    }
    //forgot Password
    async CheckUser(payload) {
        const response = await Repository.post('/auth/forgot-password', payload)
            .then((response) => {
                return response;
            }).catch((error) => {
                return error
            })
        return response;
    }
    //reset password
    async resetPass(token, payload) {
        const response = await Repository.post(`/auth/reset-password/${token}`, payload)
            .then((response) => {
                return response;
            }).catch((error) => {
                return error
            })
        return response
    }


}
export default new AuthRepository()