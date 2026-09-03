import styled from "styled-components";
import { type TemplateType } from "../../pages/template";

interface Props{
  items: TemplateType[];
  selectId: number;
  setSelectId: React.Dispatch<React.SetStateAction<number>>;

}


export function SideBar({items, selectId, setSelectId}: Props){
  
  return(
    <>
    <Container>
      <SideBarTitle>템플릿</SideBarTitle>
      {items.map((item) => (
        <TemplateCard key={item.id} active={selectId === item.id} onClick={() => setSelectId(item.id)}>
          <TemplateTitle>{item.title}</TemplateTitle>
          <TemplateText>{item.content}</TemplateText>
        </TemplateCard>))}
    </Container>
    </>
  )
}


const Container = styled.div`
  width: 347px;
  height: 100%;
  max-height: 654px;

  padding: 45px 0 0 0;

  box-sizing: border-box;

  background: #7867E4;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;

  overflow-y: auto;

    &::-webkit-scrollbar {
    width: 10px;
  }

  &::-webkit-scrollbar-track {
    background: #7867E4;
    border-radius: 999px;
  }

  &::-webkit-scrollbar-thumb {
    background: #d1ccf0;
    border-radius: 999px;
  }
`

const SideBarTitle = styled.h3`
  width: 300px;

  font-size: 24px;
  color: white;
`

const TemplateCard = styled.div<{active: boolean}>`
  width: 300px;
  height: 160px;

  padding: 17px 17px;
  box-sizing: border-box;

  border-radius: 10px;

  background: ${({active}) => (active ? "#D1CCF0" : "#FFFFFF")} ;

  color: black;

  display: flex;
  flex-direction: column;
  flex-shrink: 0;

  gap: 8px;
`

const TemplateTitle = styled.h3`
  font-size: 16px;
  color: black;
`

const TemplateText = styled.p`
  font-size: 14px;
  color: black;
`