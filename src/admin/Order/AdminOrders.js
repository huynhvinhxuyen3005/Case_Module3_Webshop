
import { useEffect, useState } from 'react';
import { Table, Tag, Space, Select, Button, Card } from 'antd';
import * as orderApi from '../../services/orderService';
import * as productApi from '../../services/productService';
import { formatDate, formatPrice } from '../../utils/format';
import { ORDER_STATUS } from '../../utils/constants';
import { EyeOutlined } from '@ant-design/icons';

export default function AdminOrders(){
  const [rows, setRows] = useState([]);
  const [pendingChanges, setPendingChanges] = useState({});

  const load = async () => {
    const [orders, products] = await Promise.all([orderApi.getAll(), productApi.getAll()]);
    setRows(orders.map(o => ({
      key:o.id,
      id:o.id,
      createdAt:formatDate(o.createdAt),
      status:o.status,
      summary:o.items.map(i=>{
        const p = products.find(pp=>pp.id===i.productId);
        return `${p?.name} x${i.quantity}`;
      }).join(', '),
      total:o.items.reduce((s,i)=>{
        const p = products.find(pp=>pp.id===i.productId);
        return s + (p?.price||0)*i.quantity;
      },0)
    })));
  };
  useEffect(()=>{ load(); },[]);

  const handleStatusChange = (id, newStatus) => {
    setPendingChanges(prev => ({
      ...prev,
      [id]: newStatus
    }));
  };

  const saveAllChanges = async () => {
    try {
      const changePromises = Object.entries(pendingChanges).map(([id, newStatus]) => 
        orderApi.patch(id, { status: newStatus })
      );
      
      await Promise.all(changePromises);
      alert('Cập nhật tất cả trạng thái đơn hàng thành công');
      setPendingChanges({});
      await load();
    } catch (error) {
      alert('Có lỗi xảy ra khi cập nhật trạng thái');
    }
  };

  const hasChanges = Object.keys(pendingChanges).length > 0;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 'bold', color: '#333' }}>
          Quản lý đơn hàng
        </h1>
        <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: 16 }}>
          Quản lý tất cả đơn hàng từ khách hàng.
        </p>
      </div>

      <Card 
        style={{ 
          borderRadius: 12,
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: 'none'
        }}
      >
        <Table 
          dataSource={rows} 
          rowKey="id" 
          columns={[
            { 
              title:'Mã đơn', 
              dataIndex:'id', 
              render:v=>
                <Button 
                  type="link" 
                  icon={<EyeOutlined />}
                  onClick={()=>window.location.href = `/admin/orders/${v}`}
                  style={{ padding: 0, fontWeight: 500 }}
                >
                  {v}
                </Button> 
            },
            { 
              title:'Ngày tạo', 
              dataIndex:'createdAt',
              render: (text) => <span style={{ color: '#666' }}>{text}</span>
            },
            { 
              title:'Sản phẩm', 
              dataIndex:'summary',
              render: (text) => <span style={{ fontSize: 13 }}>{text}</span>
            },
            { 
              title:'Tổng tiền', 
              dataIndex:'total', 
              render:v=>
                <span style={{ fontWeight: 'bold', color: '#1677ff' }}>
                  {formatPrice(v)}
                </span> 
            },
            { 
              title:'Trạng thái', 
              dataIndex:'status', 
              render:(s,r)=>(
                <Select 
                  size="small" 
                  value={pendingChanges[r.id] || s} 
                  onChange={(val)=>handleStatusChange(r.id,val)}
                  style={{ minWidth: 120 }}
                  options={[
                    {value:ORDER_STATUS.PENDING,label:'Chờ xử lý'},
                    {value:ORDER_STATUS.DELIVERED,label:'Đã giao'},
                    {value:ORDER_STATUS.CANCELLED,label:'Đã hủy'}
                  ]}
                />
              ) 
            }
          ]}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} của ${total} đơn hàng`
          }}
        />
        
        {hasChanges && (
          <div style={{ 
            marginTop: 16, 
            padding: 16, 
            background: '#f6ffed', 
            border: '1px solid #b7eb8f',
            borderRadius: 8,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span style={{ color: '#52c41a', fontWeight: 500 }}>
              Có {Object.keys(pendingChanges).length} thay đổi chưa lưu
            </span>
            <Space>
              <Button 
                onClick={() => setPendingChanges({})}
                style={{ borderRadius: 6 }}
              >
                Hủy thay đổi
              </Button>
              <Button 
                type="primary" 
                onClick={saveAllChanges}
                style={{ 
                  borderRadius: 6,
                  fontWeight: 500
                }}
              >
                Lưu tất cả thay đổi
              </Button>
            </Space>
          </div>
        )}
      </Card>
    </div>
  );
}
