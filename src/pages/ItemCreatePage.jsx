
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./ItemCreatePage.css";

function ItemCreatePage() {
  const navigate = useNavigate();

  const [itemName, setItemName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);

  // 이미지 미리보기 주소 정리
  useEffect(() => {
    return () => {
      images.forEach((image) => {
        URL.revokeObjectURL(image.preview);
      });
    };
  }, [images]);

  // 이미지 선택
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    const imageFiles = files.filter((file) =>
      file.type.startsWith("image/")
    );

    const newImages = imageFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...newImages]);

    e.target.value = "";
  };

  // 이미지 순서 변경
  const moveImage = (index, direction) => {
    const target = index + direction;

    if (target < 0 || target >= images.length) return;

    setImages((prev) => {
      const updated = [...prev];

      [updated[index], updated[target]] = [
        updated[target],
        updated[index],
      ];

      return updated;
    });
  };

  // 이미지 삭제
  const deleteImage = (index) => {
    setImages((prev) => {
      const updated = [...prev];
      const removed = updated.splice(index, 1)[0];

      URL.revokeObjectURL(removed.preview);

      return updated;
    });
  };

  // 물품 등록
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!itemName.trim() || !category || !description.trim()) {
      alert("필수 항목을 모두 입력해 주세요.");
      return;
    }

    const itemData = {
      itemName,
      category,
      description,
      images: images.map((image) => image.file),
    };

    console.log("등록할 물품 정보:", itemData);

    alert("물품 정보가 입력되었습니다.");
  };

  return (
    <div className="create-page">
      <div className="create-card">

        <h1>물품 등록</h1>
        <p className="subtitle">
          필요한 물건을 이웃과 나눠 쓰세요.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>물품명</label>
            <input
              type="text"
              placeholder="물품명을 입력해 주세요."
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>카테고리</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">카테고리를 선택해 주세요.</option>
              <option value="공구">공구</option>
              <option value="캠핑">캠핑</option>
              <option value="전자기기">전자기기</option>
              <option value="스포츠">스포츠</option>
              <option value="기타">기타</option>
            </select>
          </div>

          <div className="form-group">
            <label>물품 설명</label>
            <textarea
              placeholder="물품의 상태와 특징을 입력해 주세요."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="5"
              required
            />
          </div>

          {/* 이미지 등록 */}
          <div className="form-group">
            <label>물품 사진</label>

            <label className="image-upload">
              <span className="upload-icon">＋</span>
              <span>사진을 선택해 주세요.</span>
              <span className="upload-info">
                여러 장 선택할 수 있습니다.
              </span>

              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
                hidden
              />
            </label>

            {/* 이미지 미리보기 */}
            {images.length > 0 && (
              <div className="image-preview-list">
                {images.map((image, index) => (
                  <div className="image-preview-item" key={image.preview}>

                    <img
                      src={image.preview}
                      alt={`물품 사진 ${index + 1}`}
                    />

                    {index === 0 && (
                      <span className="main-image-label">
                        대표 이미지
                      </span>
                    )}

                    <div className="image-controls">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => moveImage(index, -1)}
                      >
                        ←
                      </button>

                      <button
                        type="button"
                        disabled={index === images.length - 1}
                        onClick={() => moveImage(index, 1)}
                      >
                        →
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteImage(index)}
                      >
                        삭제
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

          <button type="submit" className="submit-button">
            물품 등록
          </button>

          <button
            type="button"
            className="cancel-button"
            onClick={() => navigate("/items")}
          >
            취소
          </button>

        </form>
      </div>
    </div>
  );
}

export default ItemCreatePage;
