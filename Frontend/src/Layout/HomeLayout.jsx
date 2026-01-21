import React from 'react';

import Footer from '@/components/Footer';
import Header from '@/components/Header';

const HomeLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Header />

      <main className="flex-1">{children}</main>

      <Footer />
    </div>
  );
};

export default HomeLayout;
