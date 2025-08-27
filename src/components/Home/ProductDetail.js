
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as productApi from '../../services/productService';
import * as orderApi from '../../services/orderService';
import { Card, Space, InputNumber, Button } from 'antd';
import { formatPrice } from '../../utils/format';
import { useAuth } from '../../context/AuthContext';

export default function ProductDetail(){
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [qty, setQty] = useState(1);
  const { user } = useAuth();
  const nav = useNavigate();

  useEffect(()=>{ productApi.getById(id).then(setP); },[id]);
  if(!p) return null;

  const buy = async () => {
    if (!user) {
      alert('Vui lòng đăng nhập để mua hàng');
      return nav('/login');
    }
    if (qty < 1) {
      alert('Số lượng phải lớn hơn 0');
      return;
    }
    if (qty > p.stock) {
      alert('Số lượng vượt quá tồn kho');
      return;
    }
    
    try {
      await orderApi.create({ userId: user.id, items: [{ productId: p.id, quantity: qty }] });
      alert('Tạo đơn hàng thành công');
      nav('/orders');
    } catch (error) {
      alert('Có lỗi xảy ra khi tạo đơn hàng');
    }
  };

  return (
    <Card title={p.name}>
      <div style={{ marginBottom: 16 }}>
        <p style={{ fontSize: 16, lineHeight: 1.6 }}>{p.description}</p>
        <p style={{ fontSize: 18, fontWeight: 'bold', color: '#1677ff' }}>
          Giá: {formatPrice(p.price)}
        </p>
        <p style={{ fontSize: 14 }}>
          Tồn kho: <b style={{ color: p.stock > 0 ? '#52c41a' : '#f5222d' }}>{p.stock}</b>
        </p>
      </div>
      <Space>
        <InputNumber 
          min={1} 
          max={p.stock} 
          value={qty} 
          onChange={setQty}
          placeholder="Số lượng"
          style={{ width: 120 }}
        />
        <Button 
          type="primary" 
          onClick={buy}
          disabled={p.stock === 0}
          size="large"
        >
          {p.stock === 0 ? 'Hết hàng' : 'Mua ngay'}
        </Button>
      </Space>
    </Card>
  );
}
