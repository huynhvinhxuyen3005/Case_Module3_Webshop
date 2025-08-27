
import { Routes, Route } from 'react-router-dom';
import RequireAdmin from '../guards/RequireAdmin';
import AdminHeader from '../admin/Layout/AdminHeader';
import AdminSidebar from '../admin/Layout/AdminSidebar';
import { Layout } from 'antd';
import AdminDashboard from '../admin/Dashboard/AdminDashboard';
import ProductsAdmin from '../admin/Product/ProductsAdmin';
import AddProduct from '../admin/Product/AddProduct';
import EditProduct from '../admin/Product/EditProduct';
import AdminOrders from '../admin/Order/AdminOrders';
import EditOrderStatus from '../admin/Order/EditOrderStatus';

function AdminLayout() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <AdminSidebar />
      <Layout>
        <AdminHeader />
        <Layout.Content style={{ padding: 16 }}>
          <Routes>
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<ProductsAdmin />} />
            <Route path="products/add" element={<AddProduct />} />
            <Route path="products/:id/edit" element={<EditProduct />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="orders/:id" element={<EditOrderStatus />} />
          </Routes>
        </Layout.Content>
      </Layout>
    </Layout>
  );
}

export default function AdminRoutes() {
  return (
    <RequireAdmin>
      <AdminLayout />
    </RequireAdmin>
  );
}
