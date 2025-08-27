
import { Row, Col, Card, Button, Statistic, Space } from 'antd';
import { 
  ShoppingOutlined, 
  ShoppingCartOutlined,
  UserOutlined,
  DollarOutlined 
} from '@ant-design/icons';

export default function AdminDashboard(){
  const stats = [
    { 
      title: 'Tổng sản phẩm', 
      value: 4, 
      icon: <ShoppingOutlined />, 
      color: '#1677ff',
      link: '/admin/products'
    },
    { 
      title: 'Đơn hàng mới', 
      value: 3, 
      icon: <ShoppingCartOutlined />, 
      color: '#faad14',
      link: '/admin/orders'
    },
    { 
      title: 'Tổng khách hàng', 
      value: 4, 
      icon: <UserOutlined />, 
      color: '#52c41a'
    },
    { 
      title: 'Doanh thu tháng', 
      value: '125M', 
      icon: <DollarOutlined />, 
      color: '#f5222d'
    },
  ];
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 'bold', color: '#333' }}>
          Dashboard
        </h1>
        <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: 16 }}>
          Chào mừng trở lại! Đây là tổng quan về cửa hàng của bạn.
        </p>
      </div>

      <Row gutter={[24, 24]}>
        {stats.map((stat, i) => (
          <Col xs={24} sm={12} lg={6} key={i}>
            <Card 
              hoverable
              style={{ 
                borderRadius: 12,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                border: 'none'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <Statistic
                    title={stat.title}
                    value={stat.value}
                    valueStyle={{ color: stat.color, fontSize: 24, fontWeight: 'bold' }}
                  />
                </div>
                <div style={{ 
                  fontSize: 32, 
                  color: stat.color,
                  opacity: 0.8
                }}>
                  {stat.icon}
                </div>
              </div>
              {stat.link && (
                <Button 
                  type="link" 
                  onClick={() => window.location.href = stat.link}
                  style={{ 
                    color: stat.color, 
                    padding: 0, 
                    marginTop: 8,
                    fontWeight: 500
                  }}
                >
                  Xem chi tiết →
                </Button>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card 
            title="Quản lý nhanh" 
            style={{ 
              borderRadius: 12,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              border: 'none'
            }}
          >
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button 
                type="primary" 
                size="large" 
                icon={<ShoppingOutlined />}
                onClick={() => window.location.href = '/admin/products'}
                style={{ width: '100%', height: 48, borderRadius: 8 }}
              >
                Quản lý sản phẩm
              </Button>
              <Button 
                size="large" 
                icon={<ShoppingCartOutlined />}
                onClick={() => window.location.href = '/admin/orders'}
                style={{ width: '100%', height: 48, borderRadius: 8 }}
              >
                Quản lý đơn hàng
              </Button>
            </Space>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card 
            title="Thống kê gần đây" 
            style={{ 
              borderRadius: 12,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              border: 'none'
            }}
          >
            <div style={{ color: '#666', lineHeight: 1.8 }}>
              <p>📦 <strong>3</strong> đơn hàng mới trong ngày</p>
              <p>💰 <strong>125M</strong> doanh thu tháng này</p>
              <p>👥 <strong>4</strong> khách hàng đã đăng ký</p>
              <p>📊 <strong>85%</strong> tỷ lệ đơn hàng thành công</p>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
