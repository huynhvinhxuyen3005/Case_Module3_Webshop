
import { useEffect, useState } from 'react';
import { Table, Button, Popconfirm, Space, Card, Tag } from 'antd';
import { useNavigate } from 'react-router-dom';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import * as productApi from '../../services/productService';
import { formatPrice } from '../../utils/format';

export default function ProductsAdmin(){
  const [data, setData] = useState([]);
  const nav = useNavigate();

  const load = async ()=> setData(await productApi.getAll());
  useEffect(()=>{ load(); }, []);

  const del = async (id) => {
    try {
      await productApi.remove(id);
      alert('Xóa sản phẩm thành công');
      load();
    } catch (error) {
      alert('Có lỗi xảy ra khi xóa sản phẩm');
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 'bold', color: '#333' }}>
          Quản lý sản phẩm
        </h1>
        <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: 16 }}>
          Quản lý tất cả sản phẩm trong cửa hàng của bạn.
        </p>
      </div>

      <Card 
        style={{ 
          borderRadius: 12,
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: 'none'
        }}
      >
        <div style={{ marginBottom: 16 }}>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={()=>window.location.href = '/admin/products/add'}
            style={{ borderRadius: 8 }}
          >
            Thêm sản phẩm mới
          </Button>
        </div>
        
        <Table 
          rowKey="id" 
          dataSource={data} 
          columns={[
            { 
              title:'Tên sản phẩm', 
              dataIndex:'name',
              render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>
            },
            { 
              title:'Giá', 
              dataIndex:'price',
              render: (price) => <Tag color="blue" style={{ fontSize: 12 }}>{formatPrice(price)}</Tag>
            },
            { 
              title:'Tồn kho', 
              dataIndex:'stock',
              render: (stock) => (
                <Tag color={stock > 0 ? 'green' : 'red'} style={{ fontSize: 12 }}>
                  {stock} {stock === 0 ? '(Hết hàng)' : ''}
                </Tag>
              )
            },
            { 
              title:'Hành động', 
              render:(_,r)=>(
                <Space>
                  <Button 
                    type="primary" 
                    size="small" 
                    icon={<EditOutlined />}
                    onClick={()=>window.location.href = `/admin/products/${r.id}/edit`}
                    style={{ borderRadius: 6 }}
                  >
                    Sửa
                  </Button>
                  <Popconfirm 
                    title="Xóa sản phẩm?" 
                    description="Bạn có chắc chắn muốn xóa sản phẩm này?" 
                    onConfirm={()=>del(r.id)}
                    okText="Xóa"
                    cancelText="Hủy"
                  >
                    <Button 
                      danger 
                      size="small" 
                      icon={<DeleteOutlined />}
                      style={{ borderRadius: 6 }}
                    >
                      Xóa
                    </Button>
                  </Popconfirm>
                </Space>
              )
            }
          ]}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} của ${total} sản phẩm`
          }}
        />
      </Card>
    </div>
  );
}
