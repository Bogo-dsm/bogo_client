import styled from "styled-components";

interface Props{
  content: string
}

export default function AuthTitle({content}: Props){
  return(
  <>
    <Title>{content}</Title>
  </>
  )
}

const Title = styled.h1`
 font-size: 40px;
 color: #000000;
`