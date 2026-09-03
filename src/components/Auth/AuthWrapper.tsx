import styled from "styled-components"


// export default function AuthWrapper(){
//   return(
//     <>
//       <Wrapper/>
//     </>
//   )
// }


export const AuthWrapper = styled.div<{height: string}>`
  width:800px;
  height: ${(prop) => prop.height}px;

  border-radius: 5px;

  box-shadow: -5px 4px 4px 0px rgba(0, 0, 0, 0.25);

  display: flex;
  
`