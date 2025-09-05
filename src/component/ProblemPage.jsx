import React from "react";
import Card from "react-bootstrap/Card";

const ProblemPage = ({ title, description, solution }) => {
  return (
    // <div style={{ padding: "1rem" }}>
    //
    // </div>
    <div className="flex justify-center items-center mt-[150px]">
      <Card  style={{ width: "18rem" }}>
        <Card.Body className="max-h-[30%]">
          <div>
            <h3>문제</h3>
            <p>{title}</p>
            <h3>코드</h3>
            <p>{description}</p>
            <h3>해설</h3>
            <p>{solution}</p>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ProblemPage;
