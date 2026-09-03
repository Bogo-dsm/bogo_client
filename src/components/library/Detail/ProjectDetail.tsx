import styled from "styled-components"
import type { ProjectType } from "../../../pages/library"

interface Props{
  ProjectItem: ProjectType[]
}

export function ProjectDetail({ProjectItem}:Props){
  return(
  <>
    <Wrapper>
      {ProjectItem.map((ProjectItem) => { 
        return(
          <ProjectCard key={ProjectItem.id}>
            <ProjectTitle>{ProjectItem.Title}</ProjectTitle>
            <ProjectExplanation>ㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁㅁ</ProjectExplanation>
            <ProjectDate>생성일: {ProjectItem.cractDate}</ProjectDate>
          </ProjectCard>)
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

const ProjectCard = styled.div`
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

const ProjectTitle = styled.h2`
  font-size: 20px;
  color: white;
`

const ProjectExplanation = styled.p`
  font-size: 16px;
  color: white;
`

const ProjectDate = styled.p`
  font-size: 16px;
  color: white;
  display: flex;
  
`


