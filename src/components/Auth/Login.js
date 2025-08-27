
import { Card, Form, Input, Button } from 'antd';
import { useAuth } from '../../context/AuthContext';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Login(){
  const { login } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const from = loc.state?.from?.pathname || '/';

  const onFinish = async (v) => {
    try{
      const user = await login(v.username, v.password);
      alert('Đăng nhập thành công');
      
      if (user.role === 'admin') {
        alert('Chào mừng Admin! Chuyển đến trang quản trị...');
        nav('/admin');
      } else {
        nav(from);
      }
    }catch(error){
      alert('Sai tài khoản hoặc mật khẩu');
    }
  };
  
  return (
    <Card title="Đăng nhập" style={{ maxWidth: 420, margin: '0 auto' }}>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item label="Tài khoản" name="username" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Mật khẩu" name="password" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>Đăng nhập</Button>
      </Form>
      
      <div style={{ marginTop: 16, padding: 12, background: '#f5f5f5', borderRadius: 6 }}>
        <p style={{ margin: 0, fontSize: 12, color: '#666' }}>
          <strong>Tài khoản mẫu:</strong><br/>
          Admin: admin / 123<br/>
          User: user1 / 123
        </p>
      </div>
    </Card>
  );
}
