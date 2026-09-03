import styled from "styled-components";

interface ButtonType{
  content: string
  onClick: () => void
}

export default function SubmitButton({content, onClick}: ButtonType){
  return(
    <>
      <Button onClick={onClick}>{content}</Button>
    </>
  )
}

const Button = styled.button`
  width: 450px;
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