import styled from "styled-components";

export function Headcount(){
  return(
  <>
    <Content>
      <Title>이번 프로젝트에 참여한 인원은 몇명인가요?</Title>
      <SubTitle>몇명이 참여했는지 아래 입력창에 입력해주세요.</SubTitle>
      <Input></Input>
      <Button>다음</Button>
    </Content>
  </>
  )
}

const Content = styled.div`
  width: 818px;
  height: 403px;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 59px;
`

const Title = styled.h1`
  font-size: 40px;
`

const SubTitle = styled.p`
  font-size: 16px;
  color: #838383;
`

const Input = styled.input`
  width: 500px;
  height: 55px;

  padding: 0px 25px;
  box-sizing: border-box;

  font-size: 32px;
  font-weight: 700;

  border: 1px solid #B9B9B9;
  border-radius: 30px;
`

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