import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from './SEOHead';
import { seoData } from '../data/seoData';

const MainContent: React.FC = () => {
  return (
    <>
      <SEOHead {...seoData.home} />
      <div className="px-4 pt-10 pb-24 sm:px-6 xl:pr-0">
        <p className="flex items-center gap-2 font-mono text-xs/6 font-medium tracking-widest text-gray-600 uppercase dark:text-gray-400" data-section="true">
          Developer Playground
        </p>
        <h1 data-title="true" className="mt-2 text-3xl font-medium tracking-tight text-gray-950 dark:text-white">
          Welcome to Giri's Place
        </h1>
        <p data-description="true" className="mt-6 text-base/7 text-gray-700 dark:text-gray-400">
          A personal site with a variety of tools and blogs for developers. Explore useful features like data conversion, encryption, time management, and more.
        </p>
        <div className="prose mt-10" data-content="true">
          <div className="max-w-screen p-6 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-lg shadow-sm dark:from-green-900/20 dark:to-emerald-900/20 dark:bg-gray-800 dark:border-green-700">
            <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
              📱 QR Code Generator
              <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full dark:bg-green-800 dark:text-green-200">NEW!</span>
            </h2>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              Generate QR codes instantly from any text, URL, contact info, or WiFi credentials! Our <Link to="/tools/fun/qr-generator" className="text-green-600 hover:underline dark:text-green-400 dark:hover:text-green-300">QR code generator</Link> features real-time creation, download functionality, and smartphone scanning instructions.
            </p>
            <Link to="/tools/fun/qr-generator" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg hover:from-green-700 hover:to-emerald-700 focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 transition-all duration-200 transform hover:scale-105">
              📋 Create QR Code!
            </Link>
          </div>
          <br />
          <div className="max-w-screen p-6 bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-lg shadow-sm dark:from-purple-900/20 dark:to-pink-900/20 dark:bg-gray-800 dark:border-purple-700">
            <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
              🎯 Random Roulette
              <span className="text-xs px-2 py-1 bg-purple-100 text-purple-800 rounded-full dark:bg-purple-800 dark:text-purple-200">NEW!</span>
            </h2>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              Having trouble making decisions? Try our interactive <Link to="/tools/fun/roulette" className="text-purple-600 hover:underline dark:text-purple-400 dark:hover:text-purple-300">random roulette</Link>! Perfect for choosing lunch menus, activities, or any random selection. Customize your options and let fate decide!
            </p>
            <Link to="/tools/fun/roulette" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-700 hover:to-pink-700 focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-purple-800 transition-all duration-200 transform hover:scale-105">
              🎲 Spin the Roulette!
            </Link>
          </div>
          <br />
          <div className="max-w-screen p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-lg shadow-sm dark:from-blue-900/20 dark:to-cyan-900/20 dark:bg-gray-800 dark:border-blue-700">
            <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
              🎨 Color Palette Generator
              <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full dark:bg-blue-800 dark:text-blue-200">NEW!</span>
            </h2>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              Create beautiful color combinations for your designs! Our <Link to="/tools/fun/color-palette" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">color palette generator</Link> offers various themes like pastel, vibrant, earthy tones and more. Export as CSS or JSON for easy integration.
            </p>
            <Link to="/tools/fun/color-palette" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg hover:from-blue-700 hover:to-cyan-700 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 transition-all duration-200 transform hover:scale-105">
              🌈 Generate Colors!
            </Link>
          </div>
          <br />
          <div className="max-w-screen p-6 bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-lg shadow-sm dark:from-orange-900/20 dark:to-amber-900/20 dark:bg-gray-800 dark:border-orange-700">
            <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2">
              🌐 IP Address Lookup
              <span className="text-xs px-2 py-1 bg-orange-100 text-orange-800 rounded-full dark:bg-orange-800 dark:text-orange-200">NEW!</span>
            </h2>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              Check your IP address information including IPv4, IPv6, and ISP details. Our <Link to="/tools/network/ip-address" className="text-orange-600 hover:underline dark:text-orange-400 dark:hover:text-orange-300">IP lookup tool</Link> provides real-time information about your network connection.
            </p>
            <Link to="/tools/network/ip-address" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gradient-to-r from-orange-600 to-amber-600 rounded-lg hover:from-orange-700 hover:to-amber-700 focus:ring-4 focus:outline-none focus:ring-orange-300 dark:focus:ring-orange-800 transition-all duration-200 transform hover:scale-105">
              🔍 Check IP Address
            </Link>
          </div>
          <br />
          <div id="quick-reference" className="not-prose relative isolate scroll-mt-16">
            <div className="max-w-screen p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Developer Blog</h2>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                Technical articles about software engineering, development practices, and programming insights.
              </p>
              <Link to="/blog/software-engineer/list" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gray-700 rounded-lg hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
                Read Technical Blog
              </Link>
            </div>
            <br />
            <div className="max-w-screen p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Encoding & Decoding Tools</h2>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                Convert and transform data with <Link to="/tools/encode-decode/base64" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">Base64 encoding</Link> and <Link to="/tools/encode-decode/url" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">URL encoding</Link> tools.
              </p>
              <Link to="/tools/encode-decode/base64" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gray-700 rounded-lg hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
                Explore Encoding Tools
              </Link>
            </div>
            <br />
            <div className="max-w-screen p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">String Processing Tools</h2>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                Advanced string manipulation tools including <Link to="/tools/string/json-parser" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">JSON parser</Link>, <Link to="/tools/string/xml-parser" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">XML parser</Link>, <Link to="/tools/string/uuid-generator" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">UUID generator</Link>, and <Link to="/tools/string/string-diff-checker" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">text comparison</Link> utilities.
              </p>
              <Link to="/tools/string/uuid-generator" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gray-700 rounded-lg hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
                Explore String Tools
              </Link>
            </div>
            <br />
            <div className="max-w-screen p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Time & Date Tools</h2>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                Convert between Unix timestamps and human-readable dates. Perfect for debugging and <Link to="/tools/time/timestamp" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">timestamp conversion</Link> tasks.
              </p>
              <Link to="/tools/time/timestamp" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gray-700 rounded-lg hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
                Convert Timestamps
              </Link>
            </div>
            <br />
            <div className="max-w-screen p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Cryptographic Hash Tools</h2>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                Generate secure hashes with <Link to="/tools/hash/sha1" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">SHA-1</Link>, <Link to="/tools/hash/sha2" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">SHA-2</Link>, and <Link to="/tools/hash/sha3" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">SHA-3</Link> algorithms for data integrity verification.
              </p>
              <Link to="/tools/hash/sha2" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gray-700 rounded-lg hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
                Generate Hash
              </Link>
            </div>
            <br />
            <div className="max-w-screen p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Image Format Converter</h2>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                Convert images between formats like JPEG, PNG, WebP, and GIF. Optimize your images for web with our <Link to="/tools/image/format-converter" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">format converter</Link>.
              </p>
              <Link to="/tools/image/format-converter" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gray-700 rounded-lg hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
                Convert Images
              </Link>
            </div>
            <br />
            <div className="max-w-screen p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Encryption & Security Tools</h2>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                Secure your data with <Link to="/tools/encrypt-decrypt/aes" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">AES encryption</Link> and <Link to="/tools/encrypt-decrypt/rsa" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">RSA encryption</Link>. Essential tools for data protection and security.
              </p>
              <Link to="/tools/encrypt-decrypt/aes" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gray-700 rounded-lg hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
                Encrypt Data
              </Link>
            </div>
            <br />
            <div className="max-w-screen p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
              <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">JWT Token Tools</h2>
              <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                Decode, verify, and analyze <Link to="/tools/token/jwt" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">JSON Web Tokens (JWT)</Link>. Perfect for debugging authentication systems.
              </p>
              <Link to="/tools/token/jwt" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-gray-700 rounded-lg hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-gray-300 dark:bg-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-800">
                Decode JWT
              </Link>
            </div>
            <br />
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Explore All Developer Tools</h3>
              <p className="text-gray-700 dark:text-gray-400">Our comprehensive toolkit includes over 15 specialized utilities for developers. From <Link to="/tools/encode-decode/base64" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">data encoding</Link> to <Link to="/tools/hash/sha2" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">hash generation</Link>, we've got all your development needs covered. Check out the navigation menu to discover more tools, or visit our <Link to="/blog/software-engineer/list" className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-300">technical blog</Link> for in-depth articles about software engineering.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MainContent;
