import axios from 'axios';

export const BaseURL = 'http://localhost:3001';

const axiosInstance = axios.create({
    baseURL: "http://localhost:3001",
    withCredentials: true
})


const Connection= async()=>{
try{
    const response=await axiosInstance.get("/admin/upload/cheackconnection");
     console.log('Connection successful:', response.data);

}catch(error){
 console.error('Connection failed:', error);
}
}
Connection();


export default axiosInstance