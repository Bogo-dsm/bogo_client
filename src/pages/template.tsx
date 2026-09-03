import styled from "styled-components";
import { useState } from "react";

import { SideBar } from "../components/Template/SideBar";
import { Info } from "../components/Template/Info";

export interface TemplateType{
  id: number
  title: string
  content: string
}

const TemplateItem: TemplateType[] = [
  {id: 1, title: "책마루", content: "와 레전드와 레전드와 레전드"},
  {id: 2, title: "Bogo", content: "보고서 ai!!! 와 레전드 와 레전드 와 레전드"},
  {id: 3, title: "책마루", content: "와 레전드와 레전드와 레전드"},
  {id: 3, title: "책마루", content: "와 레전드와 레전드와 레전드"},
  {id: 3, title: "책마루", content: "와 레전드와 레전드와 레전드"},
  {id: 3, title: "책마루", content: "와 레전드와 레전드와 레전드"},
  {id: 3, title: "책마루", content: "와 레전드와 레전드와 레전드"},
  {id: 3, title: "책마루", content: "와 레전드와 레전드와 레전드"},
  {id: 3, title: "책마루", content: "와 레전드와 레전드와 레전드"},
  {id: 3, title: "책마루", content: "와 레전드와 레전드와 레전드"},
]


export default function Template(){
  const [selectId, setSelectId] = useState<number>(TemplateItem[0].id)
  const selectItem = TemplateItem.find((item) => (item.id === selectId))
    
  return(
    <>
      <Wrapper>
        <SideBar items={TemplateItem} selectId={selectId} setSelectId={setSelectId}></SideBar>
        <Info selectItem={selectItem}></Info>
      </Wrapper>
    </>
  )
} 

const Wrapper = styled.div`
  max-height: 654px;
  
  display: flex;
  flex: 1;
`