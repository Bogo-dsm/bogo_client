import styled from "styled-components";

import { PageWrapper } from "../layouts/PageWrapper/PageWrapper";
import { EnquiryInput } from "../components/Enquiry/EnquiryInput";
import EnButton from "../components/Enquiry/button";

export default function Person(){
  return(
    <>
      <PageWrapper>
        <Content>
          <EnquiryInput title="팀원 이름" width="324" heigth="35"/>
          <EnquiryInput title="전공" width="324" heigth="35"/>
          <EnquiryInput title="사용한 기술 스택" width="600" heigth="35"/>
          <EnquiryInput title="프로젝트에서 맡은 일" width="1047" heigth="320"/>
          <EnButton/>
        </Content>
      </PageWrapper>
    </>
  )
}

const Content = styled.div`
  width: 1048px;
  height: 737px;

  display: flex;
  flex-direction: column;
  gap: 15px;
`

