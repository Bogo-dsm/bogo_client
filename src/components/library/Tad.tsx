import styled from "styled-components";

export type TabType = "정보기입" | "프로젝트"

interface Props{
  TabActive: TabType  
  setTabActive: (tab: TabType) => void;
}


export function Tab({TabActive, setTabActive}: Props){
  
  
  return(
    <>
      <Container>
        <TabContent 
          active={TabActive === "정보기입"}
          onClick={() => setTabActive("정보기입")} >
          <TabText active={TabActive === "정보기입"}>정보기입</TabText>
        </TabContent>
        <TabContent 
          active={TabActive === "프로젝트"}
          onClick={() => setTabActive("프로젝트")}>
          <TabText active={TabActive === "프로젝트"}>프로젝트</TabText>
        </TabContent>
      </Container>
    </>
  )
}

const Container = styled.div`
  width: 100%;
  height: 60px;

  padding: 0 80px;
  box-sizing: border-box;

  display: flex;
  gap: 30px;

  border-bottom: 1px solid #B9B9B9;
`

const TabContent = styled.div<{active: boolean}>`
  width: 100px;
  height: 60px;

  box-sizing: border-box;
  border-bottom: 2px solid ${({active}) => (active ? "#6A5ACD" : "none")};

  display: flex;
  justify-content: center;
  align-items: center;
`

const TabText = styled.div<{active: boolean}>`
  font-size: 20px;
  color: ${({active}) => (active ? "#6A5ACD" : "#656565")};
`