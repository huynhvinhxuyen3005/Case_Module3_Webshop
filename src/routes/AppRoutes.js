
import { Routes, Route } from 'react-router-dom';
import Main from '../components/General/Main';
import ProductList from '../components/Home/ProductList';
import ProductDetail from '../components/Home/ProductDetail';
import Login from '../components/Auth/Login';
import Register from '../components/Auth/Register';
import Profile from '../components/User/Profile';
import MyOrders from '../components/Order/MyOrders';
import NotFound from '../pages/NotFound';
import Unauthorized from '../pages/Unauthorized';
import RequireAuth from '../guards/RequireAuth';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Main />}>
        <Route index element={<ProductList />} />
        <Route path="product/:id" element={<ProductDetail />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="profile" element={<RequireAuth><Profile /></RequireAuth>} />
        <Route path="orders" element={<RequireAuth><MyOrders /></RequireAuth>} />
        <Route path="unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
