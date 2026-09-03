import styled from "styled-components";
import type { TemplateType } from "../../pages/template";

interface Prop{
  selectItem: TemplateType | undefined;
}

export function Info({selectItem}: Prop){
  return(
    <>
      <ComponentWrapper>
        <TitleContent>
          <Title>보고서 템플릿 설명</Title>
          <SudTitle>{selectItem?.title}에 대한 템플릿 설명입니다.</SudTitle>
        </TitleContent>
        <Container>
          <Header>
            <HeaderText>템플릿 설명</HeaderText>
            <Button>이 템플릿 사용하기</Button>
          </Header>
          <Content>
            <Explanation>{selectItem?.content}</Explanation>
          </Content>
        </Container>
      </ComponentWrapper>
    </>
  )
}

const ComponentWrapper = styled.div`
  max-height: 654px;
  

  padding: 50px;
  box-sizing: border-box;

  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;

  gap: 40px;

  overflow-y: auto;
`

const TitleContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;

  align-self: flex-start;
`

const Title = styled.h1`
  font-size: 32px;
  color: black;
`

const SudTitle = styled.p`
  font-size: 20px;
  color: #767676;
`

const Container = styled.div`
  width: 1074px;
  height: auto;
  
  border-radius: 30px;

  display: flex;
  flex-direction: column;

  box-shadow: 4px 4px 4px 0 rgba(0, 0, 0, 0.25);
`

const Header = styled.div`
  width: 1074px;
  height: 90px;

  padding: 0 50px;
  box-sizing: border-box;

  border-radius: 30px 30px 0 0;

  background-color: #6A5ACD;

  display: flex;
  
  justify-content: space-between; 
  align-items: center;

`

const HeaderText = styled.h3`
  font-size: 20px;
  color: white;
` 

const Button = styled.button`
  width: 210px;
  height: 49px;

  background: #50449A;

  border: none;
  border-radius: 10px;

  font-size: 20px;
  color: white;

  cursor: pointer;

`

const Content = styled.div`
  width: 1074px;
  min-height: 600px;
  height: auto;

  padding: 40px 50px;
  box-sizing: border-box;
`

const Explanation = styled.p`
  font-size: 20px;
  color: black;
`