import { motion } from "framer-motion";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Body from "./components/Body";
import Home from "./components/home";
import LoginUser from "./components/LoginUser";
import LoginWorker from "./components/LoginWorker";
import SignupWorker from "./components/SignupWorker";
import SignupUser from "./components/SignUpUser";
import HomeUser from "./components/HomeUser";
import HomeWorker from "./components/HomeWorker";
export default function App() {
  return (
    <BrowserRouter basename="/">
      <Routes>
        <Route path="/" element={<Body />}>
        <Route path="/" element={<Home />}/>
          <Route path="/loginuser" element={<LoginUser />}/>
          <Route path="/loginworker" element={<LoginWorker />}/>
          <Route path="/signupworker" element={<SignupWorker />}/>
          <Route path="/signupuser" element={<SignupUser />}/>
          <Route path="/user/home" element={<HomeUser />}/>
          <Route path="/worker/home" element={<HomeWorker />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
