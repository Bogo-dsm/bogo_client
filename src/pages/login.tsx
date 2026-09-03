import styled from "styled-components";
import { useState } from "react";
import loginApi from "../api/login";
import { setAccessToken } from "../api/token";

import {PageWrapper} from "../layouts/PageWrapper/PageWrapper";
import {AuthWrapper} from "../components/Auth/AuthWrapper";
import AuthTitle from "../components/Auth/AuthTitle";
import AuthContent from "../components/Auth/AuthContent";
import InputContent from "../components/Auth/InputContent";
import InputBox from "../components/Auth/input";
import SubmitButton from "../components/Auth/SubmitButton";
import user from "../assets/user.svg";
import lock from "../assets/lock.svg"

export default function Login(){
  const [email, setEmail] = useState("")
  const [password, setPassoword] = useState("")

  const headleLogin = async () => {
    const data = await loginApi({email, password})
    setAccessToken(data.accesstoken)
  }
  
  return(
    <>
      <PageWrapper>
        <AuthWrapper height="384">
          <TextContent>
            <AuthTitle content="로그인"/>
            <TextBox>
              <AuthContent content="회원가입" color="#6A5ACD" to="/emVerification"/>
            </TextBox>
          </TextContent>
          <InputContainer>
            <Input>
              <InputContent img={user} content="아이디"/>
              <InputBox content="아이디를 입력해 주세요." width="452" value={email} onChange={(e) => setEmail(e.target.value)}/>
            </Input>
            <Input>
              <InputContent img={lock} content="비밀번호"/>
              <InputBox content="비밀번호를 입력해 주세요." width="452" value={password} type="password" onChange={(e) => setPassoword(e.target.value)}/>
            </Input>
            <SubmitButton content="로그인" onClick={() => headleLogin()}/>
          </InputContainer>
        </AuthWrapper>
      </PageWrapper>
    </>
  )
}

const TextContent = styled.div`
  width: 312px;
  height: 384px;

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
  height: 384px;

  padding: 70px 0;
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