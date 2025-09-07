import React from "react";
import { useAuth } from "../../auth/AuthProvider"; 

const Header = () => {
    const { user, logout } = useAuth(); 

    return (
        <header className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <div className="flex items-center gap-4">
                {user && (
                    <>
                        <span className="text-gray-600">
                            Signed in as: <span className="font-semibold capitalize">{user}</span>
                        </span>
                        <button
                            onClick={logout}
                            className="px-4 py-2 text-white bg-red-500 rounded-lg shadow-md hover:bg-red-600 transition-colors"
                        >
                            Logout
                        </button>
                    </>
                )}
            </div>
        </header>
    );
};

export default Header;
