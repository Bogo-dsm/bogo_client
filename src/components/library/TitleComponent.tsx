import styled from "styled-components"

export function TitleComponent(){
  return(
    <>
      <TitleContent>
        <Title>라이브러리</Title>
        <SubTitle>생성되었던 초안과 진행했던 정보기입 관련 기록들이 저장되어있는 곳 입니다</SubTitle>
      </TitleContent>
    </>
  )
}

const TitleContent = styled.div`
  display: flex;
  flex-direction: column;

  align-items: center;

  gap: 18px;
`

const Title = styled.h1`
  font-size: 48px;
  color: black;
`

const SubTitle = styled.p`
  font-size: 14px;
  color: black;
`