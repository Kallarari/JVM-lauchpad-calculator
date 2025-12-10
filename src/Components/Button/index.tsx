import { ButtonContainer } from "./styles";
import type { IButton } from "./types";

export const Button = ({Click, title}: IButton) => {

    return (<ButtonContainer onClick={Click}>
                {title}
            </ButtonContainer>
    )
}