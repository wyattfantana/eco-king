import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { Clients } from './pages/Clients';
import { Estimates } from './pages/Estimates';
import { Invoices } from './pages/Invoices';
import { Products } from './pages/Products';
import { Settings } from './pages/Settings';
import { Profile } from './pages/Profile';
import { SignUp } from './pages/auth/SignUp';
import { SignIn } from './pages/auth/SignIn';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { StorefrontLayout } from './components/storefront';
import { StorefrontHome, CategoryPage, ProductDetailPage, SearchResultsPage } from './pages/storefront';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Public Storefront */}
          <Route element={<StorefrontLayout />}>
            <Route path="/" element={<StorefrontHome />} />
            <Route path="/products" element={<CategoryPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/brand/:slug" element={<CategoryPage />} />
            <Route path="/search" element={<SearchResultsPage />} />
          </Route>

          {/* Auth */}
          <Route path="/sign-up/*" element={<SignUp />} />
          <Route path="/sign-in/*" element={<SignIn />} />

          {/* Admin Routes (Separate Auth System) */}
          <Route path="/system/control" element={<AdminLogin />} />
          <Route path="/system/dashboard" element={<AdminDashboard />} />

          {/* Protected User Routes (Admin/Business Portal) */}
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="clients" element={<Clients />} />
            <Route path="estimates" element={<Estimates />} />
            <Route path="invoices" element={<Invoices />} />
            <Route path="products" element={<Products />} />
            <Route path="settings" element={<Settings />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
