
import axios from './axiosClient';

export const login = async (username, password) => {
  const { data } = await axios.get('/users', { params: { username, password } });
  if (!data?.length) throw new Error('Invalid credentials');
  const { password: _pw, ...safe } = data[0];
  return safe;
};

export const register = async (payload) => {
  const body = { id: 'u' + Date.now(), role: 'user', ...payload };
  const { data } = await axios.post('/users', body);
  const { password: _pw, ...safe } = data;
  return safe;
};

export const updateProfile = async (id, payload) => {
  const { data } = await axios.patch(`/users/${id}`, payload);
  const { password: _pw, ...safe } = data;
  return safe;
};
