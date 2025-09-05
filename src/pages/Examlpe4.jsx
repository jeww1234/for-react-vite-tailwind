import React, { useState } from "react";
import ProblemPage from "../component/ProblemPage";

const Examlpe4 = () => {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState(null);

  const Check = () => {
    const num = parseInt(inputValue);
    if (!isNaN(num)) {
      const isPrime = primeNumber(num);
      const message = isPrime
        ? `${num}은 소수입니다.`
        : `${num}은 소수가 아닙니다.`;
      setResult(message);
      console.log(message);
    }
  };

  const primeNumber = (num) => {
    if (num > 1) {
      const sqrt = Math.floor(Math.sqrt(num));
      for (let i = 2; i <= sqrt; i++) {
        if (num % i === 0) {
          return false;
        }
      }
      return true;
    } else {
      console.log("1은 제외야~");
    }
  };
  console.log(primeNumber(11));

  const title = "이 숫자가 소수가 맞더냐?";
  const solution =
    "ex 16 -> 1,16 2,8 4,4 -> 딱 자신의 제곱근 까지만 나누어서 나머지가 0이면 소수가 아니죠";
  const description = ` 
    const primeNumber = (num) => {
    if (num > 1) {
      const sqrt = Math.floor(Math.sqrt(num));
      for (let i = 2; i <= sqrt; i++) {
        if (num % i === 0) {
          return false;
        }
      }
      return true;
    }else{
      console.log("1은 제외야~")
    }
  };`;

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
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={Check}>입력</button>
      </div>
      {result !== null && (
        <div className="mt-4 text-lg font-semibold max-w-[300px]">
          결과 : {result}
        </div>
      )}
    </div>
  );
};

export default Examlpe4;
