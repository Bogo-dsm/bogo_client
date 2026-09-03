import type { ChangeEvent } from "react";
import styled from "styled-components";

interface Props{
  content: string
  width: string
  value: string
  type?: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

export default function InputBox({content, width, value, type, onChange}: Props){
  return(
    <>
      <Input placeholder={content} width={width} value={value} type={type} onChange={onChange}/>
    </>
  )
}


export const Input = styled.input<{width: string}>`
  width: ${(prop) => prop.width}px;
  height: 45px;

  padding: 15px 13px;
  box-sizing: border-box;
  border: 1px solid #B9B9B9;
  border-radius: 5px;
  outline: none;

  font-size: 14px;
  color: #898989;

  &:focus{
    outline: none;
    border: 1px solid #464646;
  }
`