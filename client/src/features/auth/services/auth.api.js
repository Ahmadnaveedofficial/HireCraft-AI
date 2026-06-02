import axios from 'axios';

axios.defaults.baseURL=import.meta.env.VITE_BASE_URL;
axios.defaults.withCredentials = true;



export async function register({username,email,password}){
  try{
    const response = await axios.post('/api/auth/register',{
      username,
      email,
      password
    });
    return response.data;
  }
    catch(error){
        console.error(error);
    }
}
    

export async function login({email,password}){
    try{
        const response = await axios.post('/api/auth/login',{
            email,
            password
        });
        return response.data;
    }
    catch(error){
        console.error(error);
    }
}


export async function logout(){
    try{
        const response = await axios.post('/api/auth/logout');
        return response.data;
    }
    catch(error){
        console.error(error);
    }
}


export async function getCurrentUser(){
    try{
        const response = await axios.get('/api/auth/get-User-Details');
        return response.data;
    }
    catch(error){
        console.error(error);
    }

}






        
        // const api = axios.create({
        //     baseURL: import.meta.env.VITE_BASE_URL,
        //     withCredentials: true,
        // });