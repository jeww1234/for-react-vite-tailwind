import React, { useState } from "react";
import ProblemPage from "../component/ProblemPage";

const Examlpe2 = () => {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState(null);

  const Check = () => {
    const num = parseInt(inputValue);
    if (!isNaN(num)) {
      const total = oddNumber(num);
      setResult(total);
      console.log(total);
    }
  };

  const oddNumber = (num) => {
    let oddList = [];
    for (let i = 1; i < num + 1; i++) {
      if (i % 2 !== 0) {
        oddList.push(i);
      }
    }
    
    return oddList.join(", ");
  };
  console.log(oddNumber(100));

  const title = "입력한 숫자 중 홀수는?";
  const solution = "숫자를 2로 나눈 나머지가 0이 아니면? 소수겠죠~";
  const description = `
  const oddNumber = (num) => {
    let oddList = [];
    for (let i = 1; i < num + 1; i++) {
      if (i % 2 !== 0) {
        oddList.push(i);
      }
    }
    return oddList.join(", ");
  };
  console.log(oddNumber(100));`;

  return (
    <div className="flex flex-col justify-center items-center">
      <div>
        <ProblemPage
          title={title}
          description={description}
          solution={solution}
        />
      </div>
      <div className="mt-[10px]">
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={Check}>입력</button>
      </div>
      {result !== null && (
        <div className="mt-4 text-lg font-semibold max-w-[300px]">결과: {result}</div>
      )}
    </div>
  );
};

export default Examlpe2;
