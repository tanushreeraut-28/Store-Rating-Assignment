import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("app_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("app_users");
    return saved ? JSON.parse(saved) : [];
  });

  const [isLoggedIn, setIsLoggedIn] = useState(!!user);

  useEffect(() => {
    localStorage.setItem("app_user", JSON.stringify(user));
    setIsLoggedIn(!!user);
  }, [user]);

  useEffect(() => {
    localStorage.setItem("app_users", JSON.stringify(users));
  }, [users]);

  const login = (email, password) => {
    const existingUser = users.find(
      (u) => u.email === email && u.password === password
    );
    if (existingUser) {
      const normalizedUser = {
        ...existingUser,
        role: existingUser.role.toLowerCase(),
      };
      setUser(normalizedUser);
      setIsLoggedIn(true);
      return normalizedUser;
    }
    return null;
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem("app_user");
  };

  const register = ({ name, email, password, role, address }) => {
    const normalizedRole = role.toLowerCase();
    const newUser = {
      id: users.length + 1,
      name,
      email,
      password,
      role: normalizedRole,
      address,
    };
    setUsers([...users, newUser]);
    setUser(newUser);
    setIsLoggedIn(true);
    return newUser;
  };

  const addUserByAdmin = ({ name, role, email, address, password }) => {
    const newUser = {
      id: users.length + 1,
      name,
      email,
      password: password || "Temp@123",
      role: role.toLowerCase(),
      address,
    };
    setUsers([...users, newUser]);
    return newUser;
  };

  const updateUserByAdmin = (updatedUser) => {
    setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
  };

  const deleteUserByAdmin = (email) => {
    setUsers(users.filter((u) => u.email !== email));
  };

  const updatePassword = ({ oldPassword, newPassword }) => {
    return new Promise((resolve, reject) => {
      const userToUpdate = users.find(u => u.id === user.id);
      if (userToUpdate && userToUpdate.password === oldPassword) {
        userToUpdate.password = newPassword;
        setUsers([...users]);
        resolve({ success: true, message: 'Password updated successfully!' });
      } else {
        reject({ success: false, message: 'Invalid current password.' });
      }
    });
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        isLoggedIn,
        login,
        logout,
        register,
        addUserByAdmin,
        updateUserByAdmin,
        deleteUserByAdmin,
        updatePassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
