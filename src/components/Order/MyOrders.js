import { useEffect, useState } from 'react';
import { Table, Tag } from 'antd';
import { useAuth } from '../../context/AuthContext';
import * as orderApi from '../../services/orderService';
import * as productApi from '../../services/productService';
import { formatDate, formatPrice } from '../../utils/format';
export default function MyOrders(){
  const { user } = useAuth();
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const load = async () => {
      const [orders, products] = await Promise.all([
        orderApi.getByUser(user.id), productApi.getAll()
      ]);
      const merged = orders.map(o => ({
        key: o.id,
        id: o.id,
        createdAt: formatDate(o.createdAt),
        status: o.status,
        summary: o.items.map(i => {
          const p = products.find(pp => pp.id === i.productId);
          return `${p?.name} x${i.quantity}`;
        }).join(', '),
        total: o.items.reduce((s,i)=>{
          const p = products.find(pp=>pp.id===i.productId);
          return s + (p?.price || 0)*i.quantity;
        },0)
      }));
      setRows(merged);
    };
    load();
  }, [user.id]);

  return (
    <Table dataSource={rows} pagination={{ pageSize: 5 }}
      columns={[
        { title:'Mã đơn', dataIndex:'id' },
        { title:'Ngày tạo', dataIndex:'createdAt' },
        { title:'Sản phẩm', dataIndex:'summary' },
        { title:'Tổng tiền', dataIndex:'total', render:v=>formatPrice(v) },
        { title:'Trạng thái', dataIndex:'status',
          render:s=><Tag color={s==='delivered'?'green':s==='pending'?'orange':'red'}>
            {s==='delivered'?'Đã giao':s==='pending'?'Chờ xử lý':'Đã hủy'}
          </Tag>}
      ]}
    />
  );
}
