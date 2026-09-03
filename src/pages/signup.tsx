import styled from "styled-components";

import {PageWrapper} from "../layouts/PageWrapper/PageWrapper";
import {AuthWrapper} from "../components/Auth/AuthWrapper";
import AuthTitle from "../components/Auth/AuthTitle";
import AuthContent from "../components/Auth/AuthContent";
import InputContent from "../components/Auth/InputContent";
import InputBox from "../components/Auth/input";
import SubmitButton from "../components/Auth/SubmitButton";
import user from "../assets/user.svg";
import lock from "../assets/lock.svg"

export default function Signup(){
  return(
    <>
      <PageWrapper>
        <AuthWrapper height="460">
          <TextContent>
            <AuthTitle content="회원가입"/>
            <TextBox>
              <AuthContent content="로그인" color="#6A5ACD" to="/login"/>
            </TextBox>
          </TextContent>
          <InputContainer>
            <Input>
              <InputContent img={user} content="아이디"/>
              <InputBox content="아이디를 입력해 주세요." width="452"/>
            </Input>
            <Input>
              <InputContent img={lock} content="비밀번호"/>
              <InputBox content="비밀번호를 입력해 주세요." width="452"/>
            </Input>
            <Input>
              <InputContent img={lock} content="비밀번호 확인"/>
              <InputBox content="비밀번호를 재입력해 주세요." width="452"/>
            </Input>
            <SubmitButton content="로그인"/>
          </InputContainer>
        </AuthWrapper>
      </PageWrapper>
    </>
  )
}

const TextContent = styled.div`
  width: 312px;
  height: 460px;

  padding: 80px 40px;
  box-sizing: border-box;
  
  display: flex;
  flex-direction: column;
  gap: 30px;
`

const TextBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

const InputContainer = styled.div`
  width: 488px;
  height: 460px;

  padding: 70px 0 0 0;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  gap: 30px;
`

const Input = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`