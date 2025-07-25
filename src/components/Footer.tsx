import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p className="text-lg font-semibold mb-2">공연장 스케줄러</p>
        <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} All rights reserved.</p>
        <div className="mt-4">
          <a href="#" className="text-gray-300 hover:text-white mx-2">개인정보처리방침</a>
          <span className="text-gray-500">|</span>
          <a href="#" className="text-gray-300 hover:text-white mx-2">이용약관</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
