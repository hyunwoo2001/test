
import { Routes, Route, Navigate } from "react-router-dom";

import AuthPage from "../pages/AuthPage";
import HealthPage from "../pages/HealthPage";
import ItemCreatePage from "../pages/ItemCreatePage";
import ItemsPage from "../pages/ItemsPage";
import ItemDetailPage from "../pages/ItemDetailPage";
import MyItemsPage from "../pages/MyItemsPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route path="/verify" element={<AuthPage mode="verify" />} />
      <Route path="/account" element={<AuthPage mode="account" />} />

      <Route path="/health" element={<HealthPage />} />

      {/* 물품 목록 */}
      <Route path="/items" element={<ItemsPage />} />

      {/* 내 물품 목록 */}
      <Route path="/items/my" element={<MyItemsPage />} />

      {/* 물품 등록 */}
      <Route path="/items/new" element={<ItemCreatePage />} />

      {/* 물품 상세 */}
      <Route path="/items/:id" element={<ItemDetailPage />} />

      {/* 물품 수정 */}
      {/* 수정 페이지 구현 후 연결 */}

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default AppRoutes;
