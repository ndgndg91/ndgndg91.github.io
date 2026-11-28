import React from 'react';
import { useLocation, Link } from 'react-router-dom';

interface SidebarProps {
  className?: string;
  children?: React.ReactNode;
  mobileMenuOpen?: boolean;
  onCloseMobileMenu?: () => void;
}

interface NavItem {
  label: string;
  to: string;
  activeMatch: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: '📝 Blog',
    items: [
      {
        label: '🚀 Software Engineer',
        to: '/blog/software-engineer/list/',
        activeMatch: '/blog/software-engineer/list',
      },
    ],
  },
  {
    title: '🌐 Network',
    items: [
      {
        label: '📡 Check My IP',
        to: '/tools/network/ip-address/',
        activeMatch: '/tools/network/ip-address',
      },
    ],
  },
  {
    title: '🎉 Fun',
    items: [
      {
        label: '🎯 Roulette',
        to: '/tools/fun/roulette/',
        activeMatch: '/tools/fun/roulette',
      },
      {
        label: '🎨 Color Palette',
        to: '/tools/fun/color-palette/',
        activeMatch: '/tools/fun/color-palette',
      },
      {
        label: '📱 QR Generator',
        to: '/tools/fun/qr-generator/',
        activeMatch: '/tools/fun/qr-generator',
      },
    ],
  },
  {
    title: '🔐 Encode Decode',
    items: [
      {
        label: '📝 Base64',
        to: '/tools/encode-decode/base64/',
        activeMatch: '/tools/encode-decode/base64',
      },
      {
        label: '🌍 URL',
        to: '/tools/encode-decode/url/',
        activeMatch: '/tools/encode-decode/url',
      },
    ],
  },
  {
    title: '📜 String',
    items: [
      {
        label: '📄 JSON Parser',
        to: '/tools/string/json-parser/',
        activeMatch: '/tools/string/json-parser',
      },
      {
        label: '🏷️ XML Parser',
        to: '/tools/string/xml-parser/',
        activeMatch: '/tools/string/xml-parser',
      },
      {
        label: '🆔 UUID Generator',
        to: '/tools/string/uuid-generator/',
        activeMatch: '/tools/string/uuid-generator',
      },
      {
        label: '🎲 Random Hex Generator',
        to: '/tools/string/random-hex/',
        activeMatch: '/tools/string/random-hex',
      },
      {
        label: '🔍 String Diff Checker',
        to: '/tools/string/string-diff-checker/',
        activeMatch: '/tools/string/string-diff-checker',
      },
      {
        label: '📆 Byte Counter',
        to: '/tools/string/byte-counter/',
        activeMatch: '/tools/string/byte-counter',
      },
      {
        label: '🏷️ HTML Escape/Unescape',
        to: '/tools/string/html-escape-unescape/',
        activeMatch: '/tools/string/html-escape-unescape',
      },
      {
        label: '📝 Regex Cheatsheet',
        to: '/tools/string/regex-cheatsheet/',
        activeMatch: '/tools/string/regex-cheatsheet',
      },
    ],
  },
  {
    title: '⏰ Time',
    items: [
      {
        label: '🕐 Timestamp',
        to: '/tools/time/timestamp/',
        activeMatch: '/tools/time/timestamp',
      },
    ],
  },
  {
    title: '🖼️ Image',
    items: [
      {
        label: '🔄 Format Converter',
        to: '/tools/image/format-converter/',
        activeMatch: '/tools/image/format-converter',
      },
    ],
  },
  {
    title: '🎫 Token',
    items: [
      {
        label: '🔑 JWT',
        to: '/tools/token/jwt/',
        activeMatch: '/tools/token/jwt',
      },
    ],
  },
  {
    title: '#️⃣ Hash',
    items: [
      {
        label: '1️⃣ SHA-1',
        to: '/tools/hash/sha1/',
        activeMatch: '/tools/hash/sha1',
      },
      {
        label: '2️⃣ SHA-2',
        to: '/tools/hash/sha2/',
        activeMatch: '/tools/hash/sha2',
      },
      {
        label: '3️⃣ SHA-3',
        to: '/tools/hash/sha3/',
        activeMatch: '/tools/hash/sha3',
      },
    ],
  },
  {
    title: '🔒 Encrypt/Decrypt',
    items: [
      {
        label: '🔐 AES',
        to: '/tools/encrypt-decrypt/aes/',
        activeMatch: '/tools/encrypt-decrypt/aes',
      },
      {
        label: '🗝 RSA',
        to: '/tools/encrypt-decrypt/rsa/',
        activeMatch: '/tools/encrypt-decrypt/rsa',
      },
    ],
  },
];

const Sidebar: React.FC<SidebarProps> = ({
  children,
  mobileMenuOpen = false,
  onCloseMobileMenu = () => {},
}) => {
  const location = useLocation();

  const isActive = (path: string) => {
    const normalizedCurrent = location.pathname.replace(/\/+$/, '') || '/';
    const normalizedTarget = path.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
    return normalizedCurrent === normalizedTarget || location.pathname === `${normalizedTarget}.html`;
  };

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const sidebar = document.querySelector('aside[role="navigation"]');

      if (mobileMenuOpen && sidebar && !sidebar.contains(target)) {
        onCloseMobileMenu();
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen, onCloseMobileMenu]);

  return (
    <div className="p-6 pb-24">
      <nav className="flex flex-col gap-8">
        {children || (
          <div className="flex flex-col gap-3" data-autoscroll="true">
            {NAV_SECTIONS.map((section) => (
              <React.Fragment key={section.title}>
                <h3 className="font-mono text-sm/6 font-medium tracking-widest text-gray-500 uppercase sm:text-xs/6 dark:text-gray-400">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-2 border-l border-gray-100 dark:border-gray-700">
                  {section.items.map((item) => (
                    <li key={item.to} className="-ml-px flex flex-col items-start gap-2">
                      <Link
                        to={item.to}
                        onClick={onCloseMobileMenu}
                        className={`inline-block border-l-2 text-base/8 sm:text-sm/6 pl-5 sm:pl-4 ${
                          isActive(item.activeMatch)
                            ? 'border-gray-950 dark:border-white font-semibold text-gray-950 dark:text-white'
                            : 'border-gray-200 dark:border-gray-700 text-gray-600 hover:border-gray-400 hover:text-gray-950 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:text-white'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </React.Fragment>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
};

export default Sidebar;
