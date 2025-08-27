
import { Outlet } from 'react-router-dom';
import { Layout } from 'antd';
import Header from './Header';
import Footer from './Footer';

export default function Main() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header />
      <Layout.Content style={{ padding: 16 }}>
        <Outlet />
      </Layout.Content>
      <Footer />
    </Layout>
  );
}
