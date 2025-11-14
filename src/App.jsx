import { motion } from "framer-motion";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Body from "./components/Body";
import Home from "./components/Home";
import LoginUser from "./components/LoginUser";
import LoginWorker from "./components/LoginWorker";
import SignupWorker from "./components/SignupWorker";
import SignupUser from "./components/SignUpUser";
import HomeUser from "./components/HomeUser";
import HomeWorker from "./components/HomeWorker";
import UserOngoingJobs from "./components/UserOngoingJobs";
import UserAssignWorker from "./components/UserAssignWorker";
import UserAssignedJobs from "./components/UserAssignedJobs";
import UserHistory from "./components/UserHistory";
import Error from "./components/Error";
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
          <Route path="/user/job/pending" element={<UserOngoingJobs/>}/>
          <Route path="/user/job/assign" element={<UserAssignWorker/>}/>
          <Route path="/user/job/assigned" element={<UserAssignedJobs/>}/>
          <Route path="/user/job/history" element={<UserHistory/>}/>
          <Route path="/error" element={<Error />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
