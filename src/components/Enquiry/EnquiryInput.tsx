import styled from "styled-components";

interface Props{
  width: string
  heigth: string
  title: string
}

export function EnquiryInput({width, heigth, title}: Props){
  return(
    <Content>
      <Title>{title}</Title>
      <InputArae width={width} heigth={heigth}></InputArae>
    </Content>
  )
}

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`

const Title = styled.p`
  font-size: 20px;
  font-weight: 600;
`

const InputArae = styled.textarea<{width: string, heigth: string}>`
  width: ${(prop) => prop.width}px;
  height: ${(prop) => prop.heigth}px;

  box-sizing: border-box;
  padding: 10px;

  border: 1px solid #B9B9B9;
  border-radius: 10px;


`