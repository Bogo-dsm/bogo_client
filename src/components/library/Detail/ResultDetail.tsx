import styled from "styled-components"
import type { ResultType } from "../../../pages/library"

interface Props{
  itmes: ResultType[]
}

export function ResultDetail({itmes}: Props){
  return(
  <>
    <Wrapper>
      {itmes.map((itme) => {
        return(
          <ResultCard key={itme.id}>
            <ResultTitle>{itme.Title}</ResultTitle>
            <ResultExplanation>ㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁ</ResultExplanation>
            <ResultButton>다운로드</ResultButton>
          </ResultCard>
        )
      })}
    </Wrapper>
  </>
  )
}


const Wrapper = styled.div`
  width: 1350px;
  height: 660px;
  
  padding: 50px 0;
  box-sizing: border-box;

  display: flex;
  flex-wrap: wrap;

  gap: 25px;
`

const ResultCard = styled.div`
  width: 410px;
  height: 190px;

  padding: 17px 20px;
  box-sizing: border-box;
  
  background: #6A5ACD;
  border-radius: 10px;

  word-break: break-all;

  display: flex;
  flex-direction: column;

  gap: 10px;
`

const ResultTitle = styled.h3`
  font-size: 20px;
  color: white;
`

const ResultExplanation = styled.p`
  font-size: 14px;
  color: white;
`

const ResultButton = styled.button`
  width: 70px;
  height: 26px;
  
  font-size: 14px;
  color: white;

  background: #50449A;

  border: none;
  border-radius: 5px;

  display: flex;
  justify-content: center;
  align-items: center;
`