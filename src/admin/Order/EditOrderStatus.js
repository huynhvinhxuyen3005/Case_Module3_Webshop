
import { useParams } from 'react-router-dom';
import { Card, Select, Tag, Button, Space } from 'antd';
import { useEffect, useState } from 'react';
import * as orderApi from '../../services/orderService';
import { ORDER_STATUS } from '../../utils/constants';

export default function EditOrderStatus(){
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  
  useEffect(()=>{ 
    orderApi.getById(id).then(orderData => {
      setOrder(orderData);
      setSelectedStatus(orderData.status);
    }); 
  },[id]);
  
  const handleSave = async () => { 
    try {
      await orderApi.patch(id, { status: selectedStatus }); 
      alert('Cập nhật trạng thái đơn hàng thành công'); 
      window.location.href = '/admin/orders'; 
    } catch (error) {
      alert('Có lỗi xảy ra khi cập nhật trạng thái');
    }
  };
  
  if(!order) return null;
  
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 'bold', color: '#333' }}>
          Cập nhật trạng thái đơn hàng
        </h1>
        <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: 16 }}>
          Cập nhật trạng thái cho đơn hàng #{id}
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
        <div style={{ marginBottom: 24 }}>
          <p><strong>Mã đơn hàng:</strong> {id}</p>
          <p><strong>Ngày tạo:</strong> {new Date(order.createdAt).toLocaleString('vi-VN')}</p>
          <p><strong>Trạng thái hiện tại:</strong> 
            <Tag color={order.status==='delivered'?'green':order.status==='pending'?'orange':'red'} style={{ marginLeft: 8 }}>
              {order.status==='delivered'?'Đã giao':order.status==='pending'?'Chờ xử lý':'Đã hủy'}
            </Tag>
          </p>
        </div>

        <div style={{ marginBottom: 24 }}>
          <p><strong>Chọn trạng thái mới:</strong></p>
          <Select 
            value={selectedStatus} 
            onChange={setSelectedStatus}
            style={{ width: 300 }}
            size="large"
            options={[
              {value:ORDER_STATUS.PENDING,label:'Chờ xử lý'},
              {value:ORDER_STATUS.DELIVERED,label:'Đã giao'},
              {value:ORDER_STATUS.CANCELLED,label:'Đã hủy'}
            ]} 
          />
        </div>

        <Space>
          <Button 
            type="primary" 
            onClick={handleSave}
            size="large"
            style={{ 
              height: 48, 
              borderRadius: 8,
              fontSize: 16,
              fontWeight: 500,
              minWidth: 120
            }}
          >
            Lưu thay đổi
          </Button>
          <Button 
            onClick={() => window.location.href = '/admin/orders'}
            size="large"
            style={{ 
              height: 48, 
              borderRadius: 8,
              fontSize: 16,
              fontWeight: 500
            }}
          >
            Hủy
          </Button>
        </Space>
      </Card>
    </div>
  );
}
