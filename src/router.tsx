import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login  from "./pages/login";
import EmVerification from "./pages/emailVerification";
import Signup from "./pages/signup";
import Template from "./pages/template";
import Library from "./pages/library";
import HCPage from "./pages/HCPage";
import Person from "./pages/person";


export default function Router() {
  return(
    <>
     <BrowserRouter>
      <Routes>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/EmVerification" element={<EmVerification/>}/>
        <Route  path="/Signup" element={<Signup/>}/>
        <Route path="/Template" element={<Template/>}/>
        <Route path="/Library" element={<Library/>}/>
        <Route path="/Headcount" element={<HCPage/>}/>
        <Route path="Person" element={<Person/>}/>
      </Routes>
     </BrowserRouter>
    </>
  )
}

