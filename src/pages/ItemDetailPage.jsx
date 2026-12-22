
import { useNavigate, useParams } from "react-router-dom";

function ItemDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  // 물품 목록과 동일한 임시 데이터
  const items = [
    {
      id: 1,
      name: "전동 드릴",
      category: "공구",
      description: "가정용 전동 드릴입니다."
    },
    {
      id: 2,
      name: "캠핑 의자",
      category: "캠핑",
      description: "휴대하기 편한 캠핑 의자입니다."
    },
    {
      id: 3,
      name: "빔프로젝터",
      category: "전자기기",
      description: "영화 감상용 프로젝터입니다."
    }
  ];

  const item = items.find(
    (item) => item.id === Number(id)
  );

  if (!item) {
    return (
      <div>
        <h2>물품을 찾을 수 없습니다.</h2>
        <button onClick={() => navigate("/items")}>
          목록으로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: "800px",
      margin: "50px auto",
      padding: "30px",
      background: "#fff",
      border: "1px solid #e5e7eb",
      borderRadius: "12px"
    }}>
      <button onClick={() => navigate("/items")}>
        ← 목록으로
      </button>

      <div style={{
        marginTop: "30px",
        padding: "70px 20px",
        background: "#f3f4f6",
        textAlign: "center",
        borderRadius: "10px",
        color: "#9ca3af"
      }}>
        물품 이미지
      </div>

      <p style={{ color: "#2563eb", marginTop: "25px" }}>
        {item.category}
      </p>

      <h1>{item.name}</h1>

      <p style={{ color: "#666", lineHeight: "1.7" }}>
        {item.description}
      </p>

      <button
        onClick={() => navigate("/items")}
        style={{
          marginTop: "25px",
          padding: "12px 25px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        목록으로 돌아가기
      </button>
    </div>
  );
}

export default ItemDetailPage;
