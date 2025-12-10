import { InputContainer } from "./styles";
import type { IInput } from "./types";

export const Input = ({value}: IInput) => {
    return (
        <InputContainer  value={value}/>
    )
}