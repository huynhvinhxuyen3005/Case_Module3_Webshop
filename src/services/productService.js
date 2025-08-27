
import axios from './axiosClient';
export const getAll = async () => (await axios.get('/products')).data;
export const getById = async (id) => (await axios.get(`/products/${id}`)).data;
export const add = async (payload) => {
  const body = { id: 'p' + Date.now(), createdAt: new Date().toISOString(), ...payload };
  return (await axios.post('/products', body)).data;
};
export const update = async (id, payload) => (await axios.patch(`/products/${id}`, payload)).data;
export const remove = async (id) => (await axios.delete(`/products/${id}`)).status === 200;
