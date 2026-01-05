import React from "react";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-xl z-20 border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* LOGO */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Plannr Logo"
              width={500}
              height={500}
              className="w-full h-15"
              priority
            />
            {/* Pro Badge */}
          </Link>

          {/* Search & Location - Desktop Only */}

          {/* Right Side Actions */}
        </div>

        {/* Search & Location - Mobile Only */}
      </nav>

      {/* Modals */}
    </>
  );
};

export default Header;
