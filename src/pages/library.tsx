import styled from "styled-components";
import { useState } from "react";

import { TitleComponent } from "../components/library/TitleComponent";
import { Tab } from "../components/library/Tad";
import { ProjectDetail } from "../components/library/Detail/ProjectDetail";
import { ResultDetail } from "../components/library/Detail/ResultDetail";
import type { TabType } from "../components/library/Tad";

export interface ProjectType {
  id: number;
  Title: string;
  cractDate: string;
}

export interface ResultType {
  id: number;
  Title: string;}

const ProjectData: ProjectType[] = [
  {id: 1, Title: "와우", cractDate: "2026-01-30"},
  {id: 2, Title: "와우2", cractDate: "2026-03-30"},
  {id: 3, Title: "와우3", cractDate: "2026-05-30"},
  {id: 3, Title: "와우3", cractDate: "2026-05-30"},
  {id: 3, Title: "와우3", cractDate: "2026-05-30"},
  {id: 3, Title: "와우3", cractDate: "2026-05-30"},
  {id: 3, Title: "와우3", cractDate: "2026-05-30"},
  {id: 3, Title: "와우3", cractDate: "2026-05-30"},
  {id: 3, Title: "와우3", cractDate: "2026-05-30"},
]

const ResultData: ResultType[] = [
  {id: 1, Title: "다운"},
  {id: 2, Title: "다운2"},
  {id: 3, Title: "다운3"}
]


export default function Library(){
   const [TabActive, setTabActive] = useState<TabType>("정보기입")
  
  return(
    <>
      <PageWrapper>
        <TitleComponent/>
        <Tab TabActive={TabActive} setTabActive={setTabActive}/>
        {TabActive === "정보기입" && <ProjectDetail ProjectItem={ProjectData}/>}
        {TabActive === "프로젝트" && <ResultDetail itmes={ResultData}/>}
      </PageWrapper>
    </>
  )
}

const PageWrapper = styled.div`
  min-height: 654px;
  padding: 70px 0 0 0;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex: 1;
`

