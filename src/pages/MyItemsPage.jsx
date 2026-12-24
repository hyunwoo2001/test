
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import items from "../data/items";
import "./MyItemsPage.css";

function MyItemsPage() {
  const navigate = useNavigate();

  // 임시 로그인 사용자
  const currentUser = "홍길동";

  // 현재 사용자가 등록한 물품만 저장
  const [myItems, setMyItems] = useState(
    items.filter((item) => item.owner === currentUser)
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("전체");

  // 검색 및 카테고리 필터링
  const filteredItems = myItems.filter((item) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword);

    const matchesCategory =
      category === "전체" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  // 물품 삭제
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "정말 이 물품을 삭제하시겠습니까?"
    );

    if (!confirmDelete) return;

    setMyItems((prevItems) =>
      prevItems.filter((item) => item.id !== id)
    );

    alert("물품이 삭제되었습니다.");
  };

  return (
    <div className="my-items-page">

      {/* 페이지 제목 */}
      <div className="my-items-header">
        <div>
          <h2>내 물품 관리</h2>
          <p>내가 등록한 물품을 확인하고 관리할 수 있습니다.</p>
        </div>

        <button
          type="button"
          className="my-item-create-button"
          onClick={() => navigate("/items/new")}
        >
          + 물품 등록
        </button>
      </div>

      {/* 물품 개수 */}
      <div className="my-items-summary">
        <div>
          <span>등록한 물품</span>
          <strong>{myItems.length}개</strong>
        </div>
      </div>

      {/* 검색 및 카테고리 */}
      <div className="my-item-search">
        <input
          type="text"
          placeholder="물품 이름 또는 설명 검색"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="전체">전체 카테고리</option>
          <option value="공구">공구</option>
          <option value="캠핑">캠핑</option>
          <option value="전자기기">전자기기</option>
          <option value="스포츠">스포츠</option>
        </select>
      </div>

      <div className="my-items-result">
        검색 결과 {filteredItems.length}개
      </div>

      {/* 물품 목록 */}
      {filteredItems.length > 0 ? (
        <div className="my-items-grid">
          {filteredItems.map((item) => (
            <div className="my-item-card" key={item.id}>

              <div
                className="my-item-image"
                onClick={() => navigate(`/items/${item.id}`)}
              >
                <span>물품 이미지</span>
              </div>

              <div className="my-item-content">
                <span className="my-item-category">
                  {item.category}
                </span>

                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <div className="my-item-owner">
                  등록자: {item.owner}
                </div>

                <div className="my-item-buttons">
                  <button
                    type="button"
                    className="my-item-detail-button"
                    onClick={() => navigate(`/items/${item.id}`)}
                  >
                    상세 보기
                  </button>

                  <button
                    type="button"
                    className="my-item-edit-button"
                    onClick={() =>
                      navigate(`/items/${item.id}/edit`)
                    }
                  >
                    수정
                  </button>

                  <button
                    type="button"
                    className="my-item-delete-button"
                    onClick={() => handleDelete(item.id)}
                  >
                    삭제
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="my-items-empty">
          <h3>등록한 물품이 없습니다.</h3>
          <p>
            검색 조건을 변경하거나 새로운 물품을 등록해 보세요.
          </p>

          <button
            type="button"
            onClick={() => navigate("/items/new")}
          >
            물품 등록하기
          </button>
        </div>
      )}

    </div>
  );
}

export default MyItemsPage;
