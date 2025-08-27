
import dayjs from 'dayjs';
export const formatPrice = (v) => (v ?? 0).toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
export const formatDate = (d) => dayjs(d).format('DD/MM/YYYY HH:mm');
