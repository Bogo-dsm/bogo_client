import axios from "axios";

interface LoginProps{
  email: string
  password: string
}


export default async function loginApi({email, password}: LoginProps) {
  try{
    const response = await axios.post("/login", {
      email, 
      password 
    })      
    return response.data
    const staus = response.status
    console.log(staus) 

  }catch(err){
    console.error(err)
  }

} 