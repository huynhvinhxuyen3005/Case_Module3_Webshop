
import { Layout, Menu } from 'antd';
import { useLocation } from 'react-router-dom';
import { 
  DashboardOutlined, 
  ShoppingOutlined, 
  ShoppingCartOutlined
} from '@ant-design/icons';

export default function AdminSidebar(){
  const loc = useLocation();
  const items = [
    { 
      key:'/admin', 
      icon: <DashboardOutlined />,
      label: <a href="/admin">Trang chủ</a>
    },
    { 
      key:'/admin/products', 
      icon: <ShoppingOutlined />,
      label: <a href="/admin/products">Quản lý sản phẩm</a> 
    },
    { 
      key:'/admin/orders', 
      icon: <ShoppingCartOutlined />,
      label: <a href="/admin/orders">Quản lý đơn hàng</a> 
    },
  ];
  return (
    <Layout.Sider 
      theme="light" 
      width={250}
      style={{
        boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
        borderRight: '1px solid #f0f0f0'
      }}
    >
      <div style={{ 
        height: 64, 
        display:'flex', 
        alignItems:'center', 
        justifyContent: 'center',
        padding: '0 16px',
        fontWeight: 700,
        fontSize: 18,
        borderBottom: '1px solid #f0f0f0',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff'
      }}>
        🛍️ ShopX Admin
      </div>
      <Menu 
        theme="light" 
        mode="inline" 
        selectedKeys={[loc.pathname]} 
        items={items}
        style={{
          borderRight: 'none',
          paddingTop: 16
        }}
      />
    </Layout.Sider>
  );
}
