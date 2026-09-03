import axios from "axios";

interface Props{
  email: string
  code?: string
}


export async function emailVerification({email, code}: Props){
  try{
    const response = await axios.post("/verify", {
      email,
      code
    })

    return response
  }catch(err){
    console.error(err)
  }
}

export async function emailSend({email}: Props){
  try{
    const response = await axios.post("/send", {
      email
    })

    return response
  }catch(err){
    console.error(err)
  }
}