
import "./ItemCard.css";

function ItemCard({ item, onClick }) {
  return (
    <div className="item-card" onClick={onClick}>
      <div className="item-card-image">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.name} />
        ) : (
          <span>물품 이미지</span>
        )}
      </div>

      <div className="item-card-content">
        <span className="item-category">
          {item.category}
        </span>

        <h3>{item.name}</h3>

        <p>{item.description || "물품 설명이 없습니다."}</p>
      </div>
    </div>
  );
}

export default ItemCard;
