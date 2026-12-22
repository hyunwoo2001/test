
import ItemCard from "./ItemCard";
import "./ItemList.css";

function ItemList({ items, onItemClick }) {
  if (!items || items.length === 0) {
    return (
      <div className="empty-list">
        등록된 물품이 없습니다.
      </div>
    );
  }

  return (
    <div className="item-list">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          onClick={() => onItemClick(item.id)}
        />
      ))}
    </div>
  );
}

export default ItemList;
