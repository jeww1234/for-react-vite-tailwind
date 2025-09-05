import React, { useState } from "react";
import ProblemPage from "../component/ProblemPage";

const Example1 = () => {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState(null);

  const Check = () => {
    const num = parseInt(inputValue);
    if (!isNaN(num)) {
      const total = allSum(num);
      setResult(total);
      console.log(total);
    }
  };

  
  const allSum = (num) => {
    let sum = 0;
    for (let i = 1; i < num + 1; i++) {
      sum = sum + i;
    }
    return sum;
  };
  console.log(allSum(100));

  const title = "100까지 더하기";
  const solution =
    "함수로 만들어서 범위를 입력받은 매개변수 까지로 한다. 반복문에서 i를 sum에 중첩해서 더한다.";
  const description = `  
  const allSum = (num) => {
    let sum = 0;
    for (let i = 1; i < num + 1; i++) {
      sum = sum + i;
    }
    return sum;
  };
  console.log(allSum(100));`;

  return (
    <div className="flex flex-col justify-center items-center">
      <ProblemPage
        title={title}
        description={description}
        solution={solution}
      />
      <div className="mt-[10px]">
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={Check}>입력</button>
      </div>
      {result !== null && (
        <div className="mt-4 text-lg font-semibold">결과: {result}</div>
      )}
    </div>
  );
};

export default Example1;
