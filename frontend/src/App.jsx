import React from "react";
import { useState } from "react";
import { sendMessage } from "./api/client";

function App() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const handleSend = async () => {
    const res = await sendMessage(message);
    setReply(res.reply);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>👋 자기소개 페이지</h1>

      <section>
        <h2>소개</h2>
        <p>안녕하세요! 저는 개발과 건설을 공부하는 학생입니다.</p>
      </section>

      <hr />

      <section>
        <h2>💬 나에게 질문하기</h2>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="메시지를 입력하세요"
          style={{ padding: "8px", width: "300px" }}
        />
        <button onClick={handleSend} style={{ marginLeft: "10px" }}>
          보내기
        </button>

        <p style={{ marginTop: "20px" }}>
          <strong>응답:</strong> {reply}
        </p>
      </section>
    </div>
  );
}

export default App;