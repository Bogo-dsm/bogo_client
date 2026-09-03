import styled from "styled-components";
// import { useState } from "react";

interface ButtonType{
  content: string
}

export default function EmailButton({content}: ButtonType){
  // const [isAuthentication, setAuthentication] = useState(false)
  
  return(
    <>
      <Button>{content}</Button>
    </>
  )
}

const Button = styled.button<{disabled?: boolean}>`
  width: 89px;
  height: 45px;
  
  background: #6A5ACD;
  border: none;
  border-radius: 5px;
  
  font-size: 14px;
  color: white;

  cursor: pointer;

  transition: all 0.3s ease-in-out;

 &:hover{
    background: #5548A4;
 } 
`