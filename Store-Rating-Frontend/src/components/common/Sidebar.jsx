import React, { useMemo } from "react";
import { useAuth } from "../../auth/AuthProvider";
import { useNavigate } from "react-router-dom"; 

const Sidebar = () => {
    const { user } = useAuth();
    const navigate = useNavigate(); 

    const navItems = useMemo(() => ({
        admin: [
            { label: 'Dashboard', path: '/admin/dashboard' }
        ],
        storeOwner: [
            { label: 'Store Owner Dashboard', path: '/store-owner/dashboard' },
            { label: 'Store Ratings', path: '/store-ratings' }
        ],
        normalUser: [
            { label: 'Dashboard', path: '/dashboard' },
            { label: 'Browse Stores', path: '/browse-stores' } 
        ],
    }), []);

    if (!user) return null;

    return (
        <aside className="hidden md:flex flex-col w-64 p-6 text-gray-200 bg-gray-800">
            <div className="mb-8 text-center">
                <h1 className="text-2xl font-bold text-blue-400">Rate & Roam</h1>
            </div>
            <nav className="flex-1 space-y-2">
                {navItems[user].map(item => (
                    <button
                        key={item.label}
                        onClick={() => navigate(item.path)}
                        className="w-full flex items-center gap-3 p-3 text-left rounded-lg transition-colors hover:bg-gray-700 focus:outline-none"
                    >
                        {item.label}
                    </button>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
