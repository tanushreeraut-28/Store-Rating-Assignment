import React from "react";

const Footer = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-gray-900 text-white/70 text-center p-4 mt-auto">
            <p className="font-semibold">&copy; {currentYear} Rate & Roam. All rights reserved.</p>
        </footer>
    );
};

export default Footer;