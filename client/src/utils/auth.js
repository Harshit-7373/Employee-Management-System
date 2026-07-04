// Token storage utilities

export const saveToken = (token) => {
  localStorage.setItem('authToken', token);
};

export const getToken = () => {
  return localStorage.getItem('authToken');
};

export const removeToken = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('loggedInUser');
};

export const saveUser = (user) => {
  localStorage.setItem('loggedInUser', JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem('loggedInUser');
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  return !!getToken();
};
