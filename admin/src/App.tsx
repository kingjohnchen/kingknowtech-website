import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from '@/layouts/AdminLayout';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { UsersPage } from '@/pages/UsersPage';
import { RolesPage } from '@/pages/RolesPage';
import { PermissionsPage } from '@/pages/PermissionsPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { NewsPage } from '@/pages/NewsPage';
import { BannersPage } from '@/pages/BannersPage';
import { CasesPage } from '@/pages/CasesPage';
import { StoresPage } from '@/pages/StoresPage';
import { FranchisePage } from '@/pages/FranchisePage';
import { RecruitmentPage } from '@/pages/RecruitmentPage';
import { MilestonesPage } from '@/pages/MilestonesPage';
import { LogsPage } from '@/pages/LogsPage';

export function App() {
  return (
    <BrowserRouter basename="/admin">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="roles" element={<RolesPage />} />
          <Route path="permissions" element={<PermissionsPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="banners" element={<BannersPage />} />
          <Route path="cases" element={<CasesPage />} />
          <Route path="stores" element={<StoresPage />} />
          <Route path="franchise" element={<FranchisePage />} />
          <Route path="recruitment" element={<RecruitmentPage />} />
          <Route path="milestones" element={<MilestonesPage />} />
          <Route path="logs" element={<LogsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
