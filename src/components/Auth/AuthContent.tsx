import styled from "styled-components";
import { useNavigate } from "react-router-dom";
// import arrow from "../../assets/rightArrow.svg"

interface Props{
  content: string
  color: string
  to: string
}

export default function AuthContent({content, color, to}: Props){
  const navigate = useNavigate()
  
  return(
    <>
      <TextContent>
        <Text color={color} onClick={() => navigate(to)}>{content}</Text>
        {/* <Arrow src={arrow} color={color}/> */}
        <svg width="8" height="15" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M6.72168 6.66656L1.34415 12L0 10.6669L4.70546 6L0 1.33312L1.34415 0L6.72168 5.33344C6.89989 5.51024 7 5.75 7 6C7 6.25 6.89989 6.48976 6.72168 6.66656Z" fill={color}/>
        </svg>
      </TextContent>
    </>
  )
} 

const TextContent  = styled.div`
  width: 100px;
  height: 17px;

  display: flex;
  gap: 4px;

  cursor: pointer;
`

const Text = styled.p<{color: string}>`
  font-size: 14px;
  color: ${(props) => props.color};
`

// const Arrow = styled.img<{color: string}>`
//   width: 8px;
//   height: 15px;
//   filter: ${(props) => props.color};
// `