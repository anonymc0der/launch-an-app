import Link from 'next/link';
import React from 'react';

const Header = () => {
  return (
    <header className="sticky top-0 z-10 w-full border-b bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold">My Website</span>
        </Link>
        <nav className="flex items-center space-x-6">
          <Link href="/" className="text-sm font-medium hover:text-blue-600">
            Home
          </Link>
          <Link href="/about" className="text-sm font-medium hover:text-blue-600">
            About
          </Link>
          <Link href="/dashboard" className="text-sm font-medium hover:text-blue-600">
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;