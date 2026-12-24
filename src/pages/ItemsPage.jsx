
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemList from "../components/ItemList";
import items from "../data/items";
import "./ItemsPage.css";

function ItemsPage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("전체");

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

        <div className="items-header-actions">
          <button
            type="button"
            className="my-items-button"
            onClick={() => navigate("/items/my")}
          >
            내 물품 목록
          </button>

          <button
            type="button"
            className="item-create-button"
            onClick={() => navigate("/items/new")}
          >
            + 물품 등록
          </button>
        </div>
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
