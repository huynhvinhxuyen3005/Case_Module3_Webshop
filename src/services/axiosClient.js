
import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:9999',
  timeout: 10000,
});

export default instance;
