
import { Link, useNavigate } from 'react-router-dom';
import { Layout, Space, Button, Dropdown, Avatar } from 'antd';
import { UserOutlined, LogoutOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';

export default function HeaderBar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav('/');
  };

  const userMenuItems = [
    {
      key: 'orders',
      icon: <ShoppingCartOutlined />,
      label: 'Đơn hàng của tôi',
      onClick: () => nav('/orders')
    },
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Thông tin cá nhân',
      onClick: () => nav('/profile')
    },
    {
      type: 'divider'
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Đăng xuất',
      onClick: handleLogout
    }
  ];

  return (
    <Layout.Header style={{ 
      background: '#fff', 
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      borderBottom: '1px solid #f0f0f0'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
        <Link to="/" style={{ 
          fontWeight: 700, 
          fontSize: 24, 
          color: '#1677ff',
          textDecoration: 'none'
        }}>
          🛍️ ShopX
        </Link>
      </div>
      
      <Space size="middle">
        {user ? (
          <>
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <Button 
                type="text" 
                icon={<Avatar size="small" icon={<UserOutlined />} />}
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <span>{user.name}</span>
              </Button>
            </Dropdown>
          </>
        ) : (
          <>
            <Button onClick={() => nav('/login')}>Đăng nhập</Button>
            <Button type="primary" onClick={() => nav('/register')}>Đăng ký</Button>
          </>
        )}
      </Space>
    </Layout.Header>
  );
}
