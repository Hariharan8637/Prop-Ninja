import React from "react";
import { Routes, Route } from "react-router-dom";

import Step1 from "./Component/Step1";
import Step2 from "./Component/Step2";
import Step3 from "./Component/Step3";
import Step4 from "./Component/Step4";
import Step5Portfolio from "./Component/Step5";
import Step6 from "./Component/Step6";
import Step7 from "./Component/Step7";
import Step8 from "./Component/Step8";
import Layout from "./Component/Layout";
import SplashScreen from "./Component/Welcome";
import Register from "./Component/Register";
import AdminLogin from "./Admin/Login";
import AdminPanel from "./Admin/userdata";
import ChooseMapPage from "./Component/ChooseMapPage";



const App = () => {
  return (
    <Routes>
      {/* ✅ Splash Screen standalone */}
      <Route path="/" element={<SplashScreen />} />
         <Route path="/register" element={<Register />} />

      {/* ✅ Wrap Step routes inside a parent Route with Layout */}
      <Route element={<Layout />}>
        <Route path="/entry" element={<Step1 />} />
        <Route path="/welcome" element={<Step2 />} />
        <Route path="/territory" element={<Step3 />} />
        <Route path="/expertise" element={<Step4 />} />
        <Route path="/portfolio" element={<Step5Portfolio />} />
        <Route path="/challenges" element={<Step6 />} />
        <Route path="/security" element={<Step7 />} />
        <Route path="/kingdom" element={<Step8 />} />
        <Route path="/admin" element={<AdminLogin/>} />
        <Route path="/userdata" element={<AdminPanel/>} />
        <Route path="/choose-map" element={<ChooseMapPage />} />
      </Route>
    </Routes>
  );
};

export default App;
