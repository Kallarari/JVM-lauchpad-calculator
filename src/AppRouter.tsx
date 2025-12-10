import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Calculator from "./page/Caculadora/index";

function AppRouter(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/calculadora" replace />} />
                <Route path="/calculadora" element={<Calculator/>} />
            </Routes>
        </BrowserRouter>

    );
}

export default AppRouter;