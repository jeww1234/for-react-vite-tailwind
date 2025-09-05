import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Example1 from "./pages/Examlpe1";
import Example2 from "./pages/Examlpe2";
import Example3 from "./pages/Examlpe3";
import Example4 from "./pages/Examlpe4";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar2 from "./component/Navbar2";

function App() {
  const location = useLocation();

  return (
    <div>
      <Navbar2 />
      {location.pathname === "/" && (
        <div className="flex justify-center items-center h-[700px]">
          <h1 className="h-[100px]">라우터 사용해보자</h1>
        </div>
      )}

      <Routes>
        <Route path="/example1" element={<Example1 />} />
        <Route path="/example2" element={<Example2 />} />
        <Route path="/example3" element={<Example3 />} />
        <Route path="/example4" element={<Example4 />} />
      </Routes>
    </div>
  );
}

export default App;

// 문제 4
// 주어진 숫자가 소수이면 true 아니면 false를 출력하는 프로그램을 짜시오.
