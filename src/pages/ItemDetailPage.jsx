
import { useNavigate, useParams } from "react-router-dom";
import items from "../data/items";
import "./ItemDetailPage.css";

function ItemDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  // URL에서 전달받은 ID와 일치하는 물품 찾기
  const item = items.find(
    (item) => item.id === Number(id)
  );

  // 물품이 존재하지 않는 경우
  if (!item) {
    return (
      <div className="detail-page">
        <div className="detail-card not-found">
          <h2>물품을 찾을 수 없습니다.</h2>
          <p>삭제되었거나 존재하지 않는 물품입니다.</p>

          <button
            type="button"
            className="back-button"
            onClick={() => navigate("/items")}
          >
            목록으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="detail-container">

        {/* 상단 목록 이동 버튼 */}
        <button
          type="button"
          className="back-button"
          onClick={() => navigate("/items")}
        >
          ← 물품 목록
        </button>

        <div className="detail-card">

          {/* 물품 이미지 영역 */}
          <div className="detail-image">
            <div className="image-placeholder">
              <span className="image-icon">▧</span>
              <p>등록된 물품 이미지가 없습니다.</p>
            </div>
          </div>

          {/* 물품 정보 영역 */}
          <div className="detail-content">

            <div className="detail-top">
              <span className="detail-category">
                {item.category}
              </span>

              <span className="detail-status">
                대여 가능
              </span>
            </div>

            <h1 className="detail-title">
              {item.name}
            </h1>

            {/* 등록자 정보 */}
            <div className="detail-owner-box">
              <div className="owner-profile">
                {item.owner ? item.owner.charAt(0) : "?"}
              </div>

              <div className="owner-info">
                <span>물품 등록자</span>
                <strong>{item.owner || "정보 없음"}</strong>
              </div>
            </div>

            {/* 물품 설명 */}
            <div className="detail-description">
              <h3>물품 설명</h3>
              <p>
                {item.description || "등록된 설명이 없습니다."}
              </p>
            </div>

            {/* 물품 기본 정보 */}
            <div className="detail-information">
              <h3>물품 정보</h3>

              <div className="info-row">
                <span>물품명</span>
                <strong>{item.name}</strong>
              </div>

              <div className="info-row">
                <span>카테고리</span>
                <strong>{item.category}</strong>
              </div>

              <div className="info-row">
                <span>등록자</span>
                <strong>{item.owner || "정보 없음"}</strong>
              </div>
            </div>

            {/* 대여 요청 버튼 */}
            <button
              type="button"
              className="detail-rent-button"
              onClick={() =>
                alert("대여 기능은 추후 연동 예정입니다.")
              }
            >
              대여 요청하기
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetailPage;
