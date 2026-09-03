// import styled from "styled-components";
// import { useState } from "react";
// import { emailSend } from "../api/emailVerification";
// import { emailVerification } from "../api/emailVerification";

// import {PageWrapper} from "../layouts/PageWrapper/PageWrapper";
// import {AuthWrapper} from "../components/Auth/AuthWrapper";
// import AuthTitle from "../components/Auth/AuthTitle";
// import AuthContent from "../components/Auth/AuthContent";
// import InputContent from "../components/Auth/InputContent";
// import InputBox from "../components/Auth/input";
// // import SubmitButton from "../components/Auth/SubmitButton";
// import EmailButton from "../components/Auth/EmailButton";
// import email from "../assets/email.svg"
// import key from "../assets/key.svg"


// export default function EmVerification(){
//   const [email, setEmail] = useState("")
//   const [code, setCode] = useState("")
//   const [isSend, setIsSend] = useState(false)
//   const [isVerification, setIsVerification] = useState(false)


//   const headleEmailSend = async () => {
//     try{
//       await emailSend({email})
//       setIsSend(true)
//     }
//     catch(err){
//       console.error(err)
//     }
//   }

//   const headleEmailVerification = async () => {
//     try{
//       await emailVerification({email, code})
//       setIsVerification(true)
//     }
//     catch(err){
//       console.error(err)
//     }
//   }

//   return(
//     <>
//       <PageWrapper>
//         <AuthWrapper height="384">
//           <TextContent>
//               <AuthTitle content="이메일 등록"/>
//             <TextBox>
//               <AuthContent content="로그인" color="#6A5ACD" to="/login"/>
//             </TextBox>
//           </TextContent>
//           <InputContainer>
//             <Input>
//               <InputContent img={email} content="아이디"/>
//               <VerificationBox>
//                 <InputBox content="아이디를 입력해 주세요." width="353" value={email} onChange={(e) => setEmail(e.target.value)}/>
//                 <EmailButton content="인증요청"/>
//               </VerificationBox>
//             </Input>
//             <Input>
//               <InputContent img={key} content="비밀번호"/>
//               <VerificationBox>
//                 <InputBox content="비밀번호를 입력해 주세요." width="353" value={code} onChange={(e) => setCode(e.target.value)}/>
//                 <EmailButton  content="인증하기"/>
//               </VerificationBox>
//             </Input>
//             {/* <SubmitButton content="다음"/> */}
//           </InputContainer>
//         </AuthWrapper>
//       </PageWrapper>
//     </>
//   )
// }

// const TextContent = styled.div`
//   width: 312px;
//   height: 384px;

//   padding: 80px 40px;
//   box-sizing: border-box;
  
//   display: flex;
//   flex-direction: column;
//   gap: 30px;
// `

// const TextBox = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 10px;
// `

// const InputContainer = styled.div`
//   width: 488px;
//   height: 384px;

//   padding: 70px 0;
//   box-sizing: border-box;

//   display: flex;
//   flex-direction: column;
//   gap: 30px;
// `

// const Input = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 10px;
// `

// const VerificationBox = styled.div`
//   display: flex;
//   gap: 10px;
//   width: 100px;
//   height: 200px;
// `
