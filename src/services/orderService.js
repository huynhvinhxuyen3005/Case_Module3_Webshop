
import axios from './axiosClient';
export const getAll = async () => (await axios.get('/orders')).data;
export const getById = async (id) => (await axios.get(`/orders/${id}`)).data;
export const getByUser = async (userId) => (await axios.get('/orders', { params: { userId } })).data;
export const create = async (payload) => {
  const body = { id: 'o' + Date.now(), status: 'pending', createdAt: new Date().toISOString(), ...payload };
  return (await axios.post('/orders', body)).data;
};
export const patch = async (id, payload) => (await axios.patch(`/orders/${id}`, payload)).data;
