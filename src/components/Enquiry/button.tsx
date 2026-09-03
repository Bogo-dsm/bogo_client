import styled from "styled-components";



export default function EnButton(){
  return(
    <>
      <Button>다음</Button>
    </>
  )
}

const Button = styled.button`
  width: 140px;
  height: 50px;

  font-size: 20px;
  font-weight: 600;
  color: white;

  background-color: #6A5ACD;

  border: none;
  border-radius: 10px;

  cursor: pointer;

  align-self: flex-end;
  
`