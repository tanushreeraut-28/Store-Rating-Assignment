import mock from 'axios-mock-adapter';
import api from './api';

const mockApi = new mock(api, { delayResponse: 500 });

let users = [
  { id: 1, name: 'System Admin', email: 'admin@example.com', password: 'Password@1', role: 'admin', address: '123 Admin St' },
  { id: 2, name: 'Tanushree Das', email: 'tanushree@example.com', password: 'Password@1', role: 'normal user', address: '456 User Ave' },
  { id: 3, name: 'Coffee Corner Owner', email: 'owner@example.com', password: 'Password@1', role: 'store owner', address: '789 Owner Rd' },
];

let stores = [
  { id: 1, name: 'Coffee Corner', ownerId: 3, email: 'contact@coffeecorner.com', address: '123 Brew St, Beantown', description: 'Best coffee in town with a cozy atmosphere.', image: '/coffee.jpg', averageRating: 4.5 },
  { id: 2, name: 'Book Haven', ownerId: null, email: 'contact@bookhaven.com', address: '101 Story Ave, Readville', description: 'A wide collection of books from every genre imaginable.', image: '/bookStore.jpg', averageRating: 4.8 },
  { id: 3, name: 'Tech World', ownerId: null, email: 'contact@techworld.com', address: '77 Binary Blvd, Silicon City', description: 'Your one-stop shop for the latest gadgets and accessories.', image: '/techShop.jpg', averageRating: 4.2 },
];

let ratings = [
  { id: 1, storeId: 1, userId: 2, userEmail: 'tanushree@example.com', userName: 'Tanushree Das', rating: 5, comment: 'Great coffee!' },
  { id: 2, storeId: 2, userId: 2, userEmail: 'tanushree@example.com', userName: 'Tanushree Das', rating: 4, comment: 'Wonderful selection.' },
];

let nextUserId = users.length + 1;
let nextStoreId = stores.length + 1;
let nextRatingId = ratings.length + 1;

const updateStoreRating = (storeId) => {
  const storeRatings = ratings.filter(r => r.storeId === storeId);
  const store = stores.find(s => s.id === storeId);
  if (store) {
    if (storeRatings.length > 0) {
      const total = storeRatings.reduce((sum, r) => sum + r.rating, 0);
      store.averageRating = total / storeRatings.length;
    } else {
      store.averageRating = 0;
    }
  }
};

mockApi.onPost('/auth/login').reply(config => {
  const { email, password } = JSON.parse(config.data);
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    return [200, { token: 'mock-token', id: user.id, role: user.role, name: user.name, email: user.email }];
  }
  return [401, { message: 'Invalid credentials' }];
});

mockApi.onPost('/auth/register').reply(config => {
  const { name, email, password, address, role } = JSON.parse(config.data);
  if (users.some(u => u.email === email)) {
    return [409, { message: 'User with this email already exists' }];
  }
  const newUser = { id: nextUserId++, name, email, password, address, role: role || 'normal user' };
  users.push(newUser);
  return [201, { token: 'mock-token', id: newUser.id, role: newUser.role, name: newUser.name, email: newUser.email }];
});

mockApi.onPost('/auth/update-password').reply(config => {
  const { email, newPassword, oldPassword } = JSON.parse(config.data);
  const user = users.find(u => u.email === email && u.password === oldPassword);
  if (user) {
    user.password = newPassword;
    return [200, { message: 'Password updated successfully' }];
  }
  return [404, { message: 'User not found' }];
});

mockApi.onGet('/users').reply(config => {
  let filteredUsers = [...users];
  const params = config.params || {};
  if (params.name) {
    filteredUsers = filteredUsers.filter(u => u.name.toLowerCase().includes(params.name.toLowerCase()));
  }
  if (params.email) {
    filteredUsers = filteredUsers.filter(u => u.email.toLowerCase().includes(params.email.toLowerCase()));
  }
  if (params.role) {
    filteredUsers = filteredUsers.filter(u => u.role === params.role);
  }
  return [200, filteredUsers];
});

mockApi.onPost('/users').reply(config => {
  const { name, email, password, address, role } = JSON.parse(config.data);
  if (users.some(u => u.email === email)) {
    return [409, { message: 'User with this email already exists' }];
  }
  const newUser = { id: nextUserId++, name, email, password, address, role };
  users.push(newUser);
  return [201, newUser];
});

mockApi.onGet('/stores').reply(config => {
  let filteredStores = [...stores];
  const params = config.params || {};
  if (params.name) { // Add this block
    filteredStores = filteredStores.filter(s => s.name.toLowerCase().includes(params.name.toLowerCase()));
  }
  if (params.address) { // Add this block
    filteredStores = filteredStores.filter(s => s.address.toLowerCase().includes(params.address.toLowerCase()));
  }
  if (params.ownerId) {
    filteredStores = filteredStores.filter(s => s.ownerId === parseInt(params.ownerId, 10));
  }
  return [200, filteredStores];
});

mockApi.onGet(/\/stores\/\d+/).reply(config => {
  const id = parseInt(config.url.split('/').pop(), 10);
  const store = stores.find(s => s.id === id);
  return store ? [200, store] : [404, { message: 'Store not found' }];
});

mockApi.onPost('/stores').reply(config => {
  const { name, email, address, description } = JSON.parse(config.data);
  const newStore = { id: nextStoreId++, name, email, address, description, image: `https://placehold.co/400x300/e2e8f0/gray?text=${encodeURIComponent(name)}`, averageRating: 0, ownerId: null };
  stores.push(newStore);
  return [201, newStore];
});

mockApi.onPut(/\/stores\/\d+/).reply(config => {
  const id = parseInt(config.url.split('/').pop(), 10);
  const data = JSON.parse(config.data);
  const storeIndex = stores.findIndex(s => s.id === id);
  if (storeIndex !== -1) {
    stores[storeIndex] = { ...stores[storeIndex], ...data };
    return [200, stores[storeIndex]];
  }
  return [404, { message: 'Store not found' }];
});

mockApi.onDelete(/\/stores\/\d+/).reply(config => {
  const id = parseInt(config.url.split('/').pop(), 10);
  stores = stores.filter(s => s.id !== id);
  return [204];
});

mockApi.onGet('/ratings').reply(config => {
  let filteredRatings = [...ratings];
  const params = config.params || {};
  if (params.storeId) {
    filteredRatings = filteredRatings.filter(r => r.storeId === parseInt(params.storeId, 10));
  }
  if (params.userEmail) {
    filteredRatings = filteredRatings.filter(r => r.userEmail === params.userEmail);
  }
  if (params.storeId_in) {
    const storeIds = String(params.storeId_in).split(',').map(id => parseInt(id, 10));
    filteredRatings = filteredRatings.filter(r => storeIds.includes(r.storeId));
  }
  return [200, filteredRatings];
});

mockApi.onPost('/ratings').reply(config => {
  const { storeId, userId, userEmail, rating, comment } = JSON.parse(config.data);
  const user = users.find(u => u.id === userId);
  const existingRatingIndex = ratings.findIndex(r => r.storeId === storeId && r.userId === userId);
  if (existingRatingIndex !== -1) {
    ratings[existingRatingIndex].rating = rating;
    ratings[existingRatingIndex].comment = comment;
    updateStoreRating(storeId);
    return [200, ratings[existingRatingIndex]];
  } else {
    const newRating = {
      id: nextRatingId++,
      storeId,
      userId,
      userEmail,
      userName: user ? user.name : 'Anonymous',
      rating,
      comment: comment || ''
    };
    ratings.push(newRating);
    updateStoreRating(storeId);
    return [201, newRating];
  }
});

mockApi.onGet('/stats').reply(config => {
  return [200, {
    totalUsers: users.length,
    totalStores: stores.length,
    totalRatings: ratings.length,
  }];
});

export default mockApi;
