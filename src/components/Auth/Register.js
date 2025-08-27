
import { Card, Input, Button } from 'antd';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Register(){
  const { register } = useAuth();
  const navigate = useNavigate();
  
  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    name: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewUser({ ...newUser, [name]: value });
  };

  const handleRegister = async () => {
    const { username, password, name } = newUser;
    if (!username || !password || !name) {
      alert("Vui lòng nhập đầy đủ thông tin.");
      return;
    }
    
    try {
      await register(newUser);
      alert("Đăng ký thành công!");
      navigate("/login");
    } catch (error) {
      alert("Có lỗi xảy ra khi đăng ký");
    }
  };

  return (
    <Card title="Đăng ký" style={{ maxWidth: 480, margin: '0 auto' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Họ tên</label>
          <Input
            name="name"
            value={newUser.name}
            onChange={handleChange}
            placeholder="Nhập họ tên của bạn"
            size="large"
          />
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Tài khoản</label>
          <Input
            name="username"
            value={newUser.username}
            onChange={handleChange}
            placeholder="Nhập tên đăng nhập"
            size="large"
          />
        </div>
        
        <div>
          <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>Mật khẩu</label>
          <Input.Password
            name="password"
            value={newUser.password}
            onChange={handleChange}
            placeholder="Nhập mật khẩu"
            size="large"
          />
        </div>
        
        <Button 
          type="primary" 
          onClick={handleRegister}
          size="large"
          style={{ 
            marginTop: 8,
            height: 48,
            borderRadius: 8,
            fontSize: 16,
            fontWeight: 500
          }}
        >
          Đăng ký
        </Button>
      </div>
    </Card>
  );
}
