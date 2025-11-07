import React from "react";
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-amber-50"> {/* Add flex and min-h-screen */}
    <Navbar />
      <div className="container mt-5 mx-auto p-4 flex-grow"> {/* Add flex-grow */}
        {children}
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
