import * as S from "./style"
import Logo from "../../assets/bogo.svg"

export function AuthHeader(){
  return(
    <S.Container>
      <S.Logo src={Logo}></S.Logo>
      <S.TextContainer>
        <S.Text>Library</S.Text>
        <S.Text>로그인</S.Text>
      </S.TextContainer>
    </S.Container>
  )
}