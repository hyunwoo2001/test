
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemList from "../components/ItemList";
import "./ItemsPage.css";

function ItemsPage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("전체");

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
    },
    {
      id: 4,
      name: "농구공",
      category: "스포츠",
      description: "실내외에서 사용할 수 있는 농구공입니다."
    },
    {
      id: 5,
      name: "카메라",
      category: "전자기기",
      description: "사진 촬영용 카메라입니다."
    }
  ];

  const filteredItems = items.filter((item) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.description.toLowerCase().includes(keyword);

    const matchesCategory =
      category === "전체" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="items-page">

      <div className="items-header">
        <div>
          <h2>물품 목록</h2>
          <p>다양한 물품을 확인하고 대여해 보세요.</p>
        </div>

        <button
          className="item-create-button"
          onClick={() => navigate("/items/new")}
        >
          + 물품 등록
        </button>
      </div>

      <div className="item-search">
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

      <div className="item-result">
        검색 결과 {filteredItems.length}개
      </div>

      <ItemList
        items={filteredItems}
        onItemClick={(id) => navigate(`/items/${id}`)}
      />

    </div>
  );
}

export default ItemsPage;
