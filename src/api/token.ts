const ACCESS_TOKEN = "accessToken"

export const setAccessToken = (token: string) =>{
  localStorage.setItem(ACCESS_TOKEN, token)
}

export const getAccessToken = () =>{
  localStorage.getItem(ACCESS_TOKEN)
}

export const removeAccessToken = () =>{
  localStorage.removeItemItem(ACCESS_TOKEN)
}