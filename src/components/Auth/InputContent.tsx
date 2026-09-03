import styled from "styled-components";

interface Props{
  img: string;
  content: string;
}

export default function InputContnet({img, content}: Props){
  return(
    <>
      <AuthTitleBox>
        <Icon src={img}/>
        <Text>{content}</Text>
      </AuthTitleBox>
    </>
  )
  
}

const AuthTitleBox = styled.div`
  width: 158px;
  height: 15px;

  display: flex;

  gap: 5px;
`

const Icon = styled.img `
  width: 15px;
  height: 15px;
`

const Text = styled.p`
  font-size: 14px;
  color: #000000;
  margin: 0;
`