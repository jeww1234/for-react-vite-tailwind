import React, { useState } from "react";
import ProblemPage from "../component/ProblemPage";

const Examlpe3 = () => {
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState(null);

  const Check = () => {
    const num = parseInt(inputValue);
    if (!isNaN(num)) {
      const total = Tsntsn(num);
      setResult(total);
      console.log(total);
    }
  };

  const Tsntsn = (num) => {
    let resultList = [];
    for (let i = 1; i < num + 1; i++) {
      let text = "";
      if (i % 10 == 3 || i % 10 == 6 || i % 10 == 9) {
        text = "짝";
      }
      if (
        Math.floor(i / 10) == 3 ||
        Math.floor(i / 10) / 10 == 6 ||
        Math.floor(i / 10) / 10 == 9
      ) {
        text = text + "짝";
      }
      console.log(text, i);
      resultList.push(`${text || i},`);
      //369면 짝 아니면 숫자 30~39 십부터 비교? or 1부터 비교?
    }
    return resultList;
  };
  Tsntsn(50);

  const title = "99단을 하자 99단을 하자";
  const solution = "10으로 나눈 나머지가3,6,9면 일의 자리가 3,6,9 라는 뜻 추가로 10으로 나눈 몫의 정수값이 3,6,9라면 십의 자리가 3,6,9라는 뜻";
  const description = `const Tsntsn = (num) => {
    for (let i = 1; i < num + 1; i++) {
      let text = "";
      if (i % 10 == 3 || i % 10 == 6 || i % 10 == 9) {
        text = "짝";
      }
      if (
        Math.floor(i / 10) == 3 ||
        Math.floor(i / 10) / 10 == 6 ||
        Math.floor(i / 10) / 10 == 9
      ) {
        text = text + "짝";
      }
      console.log(text, i);
      //369면 짝 아니면 숫자 30~39 십부터 비교? or 1부터 비교?
    }
  };
  Tsntsn(50);`;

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
        <div className="mt-4 text-lg font-semibold max-w-[300px]">
          결과 : {result}
        </div>
      )}
    </div>
  );
};

export default Examlpe3;

// const Tsntsn = (num) => {
//   for (let i = 1; i <= num; i++) {
//     let text = "";
//     i.toString().split("").forEach((digit) => {
//       if (digit === "3" || digit === "6" || digit === "9") {
//         text += "짝";
//       }
//     });
//     console.log(text || i);
//   }
// };

//숫자를 문자열로 바꾸고 스플릿으로 쪼갠다음 forEach로 글자마다 접근해서 if문 돌린다 오우 쉣...
