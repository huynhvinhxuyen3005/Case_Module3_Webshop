
import { Card, Form, Input, Button } from 'antd';
import { useAuth } from '../../context/AuthContext';

export default function Profile(){
  const { user, updateProfile } = useAuth();
  const [form] = Form.useForm();
  
  const submit = async (v) => {
    try {
      await updateProfile({ 
        name: v.name, 
        username: v.username,
        password: v.password || undefined 
      });
      alert('Cập nhật thành công');
      form.resetFields(['password']);
    } catch (error) {
      alert('Có lỗi xảy ra khi cập nhật thông tin');
    }
  };
  
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 'bold', color: '#333' }}>
          Thông tin cá nhân
        </h1>
        <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: 16 }}>
          Cập nhật thông tin tài khoản của bạn.
        </p>
      </div>

      <Card 
        style={{ 
          borderRadius: 12,
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: 'none',
          maxWidth: 600
        }}
      >
        <Form layout="vertical" form={form} onFinish={submit} initialValues={{ name: user?.name, username: user?.username }}>
          <Form.Item 
            label="Họ tên" 
            name="name" 
            rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
          >
            <Input placeholder="Nhập họ tên của bạn" size="large" />
          </Form.Item>
          <Form.Item 
            label="Tên đăng nhập" 
            name="username" 
            rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập' }]}
          >
            <Input placeholder="Nhập tên đăng nhập" size="large" />
          </Form.Item>
          <Form.Item 
            label="Đổi mật khẩu" 
            name="password"
            extra="Để trống nếu không muốn thay đổi mật khẩu"
          >
            <Input.Password placeholder="Nhập mật khẩu mới" size="large" />
          </Form.Item>
          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              size="large"
              style={{ 
                width: '100%', 
                height: 48, 
                borderRadius: 8,
                fontSize: 16,
                fontWeight: 500
              }}
            >
              Cập nhật thông tin
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
