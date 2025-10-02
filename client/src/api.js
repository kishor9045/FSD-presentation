import axios from 'axios';
const base = 'http://localhost:4000/api';
export const api = axios.create({ baseURL: base });

export async function fetchProducts(q = '', category = ''){
  const res = await api.get('/products', { params: { q, category } });
  return res.data;
}
export async function fetchProduct(id){
  const res = await api.get('/products/' + id);
  return res.data;
}
export async function doSignup(data){ return (await api.post('/auth/signup', data)).data }
export async function doLogin(data){ return (await api.post('/auth/login', data)).data }
export async function doCheckout(payload){ return (await api.post('/checkout', payload)).data }
