
import { useEffect, useState } from 'react';
import { Card, Row, Col, Input, Tag, Space, Button, Popconfirm } from 'antd';
import { useNavigate } from 'react-router-dom';
import * as productApi from '../../services/productService';
import { formatPrice } from '../../utils/format';
import { useAuth } from '../../context/AuthContext';

export default function ProductList(){
  const [list, setList] = useState([]);
  const [q, setQ] = useState('');
  const { user } = useAuth();
  const nav = useNavigate();

  const loadProducts = async () => {
    const products = await productApi.getAll();
    setList(products);
  };

  useEffect(() => { loadProducts(); }, []);
  const filtered = list.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));

  const handleDelete = async (id) => {
    try {
      await productApi.remove(id);
      alert('Xóa sản phẩm thành công');
      loadProducts();
    } catch (error) {
      alert('Lỗi khi xóa sản phẩm');
    }
  };

  return (
    <div>
      <Card style={{ marginBottom: 16, background: 'linear-gradient(90deg,#7ec1ff,#1677ff)' }}>
        <h1 style={{ color:'#fff', margin:0 }}>Siêu sale 9,9</h1>
        <p style={{ color:'#fff' }}>Giảm đến 50%</p>
      </Card>

      <Space direction="vertical" style={{ width: '100%' }}>
        <Input.Search placeholder="Tìm kiếm sản phẩm..." value={q} onChange={e=>setQ(e.target.value)} />
        <Row gutter={[16,16]}>
          {filtered.map(p=>(
            <Col xs={12} sm={8} md={6} lg={6} key={p.id}>
              <Card title={<Button type="link" style={{ padding: 0, height: 'auto', fontSize: 16, fontWeight: 'bold' }} onClick={() => nav(`/product/${p.id}`)}>{p.name}</Button>}
                    extra={<Tag color="blue">{formatPrice(p.price)}</Tag>}
                    actions={[
                      <Button key="view" type="link" onClick={() => nav(`/product/${p.id}`)}>Xem</Button>,
                      user?.role==='admin' && <Button key="edit" type="link" onClick={() => window.location.href = `/admin/products/${p.id}/edit`}>Sửa</Button>,
                      user?.role==='admin' && (
                        <Popconfirm
                          key="delete"
                          title="Xóa sản phẩm?"
                          description="Bạn có chắc chắn muốn xóa sản phẩm này?"
                          onConfirm={() => handleDelete(p.id)}
                          okText="Xóa"
                          cancelText="Hủy"
                        >
                          <Button type="text" danger size="small">Xóa</Button>
                        </Popconfirm>
                      ),
                    ].filter(Boolean)}
              >
                <div style={{ minHeight: 60, marginBottom: 8 }}>{p.description}</div>
                <div style={{ 
                  fontSize: 12, 
                  color: p.stock > 0 ? '#52c41a' : '#f5222d',
                  fontWeight: 'bold'
                }}>
                  Tồn kho: {p.stock} {p.stock === 0 ? '(Hết hàng)' : ''}
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Space>
    </div>
  );
}
