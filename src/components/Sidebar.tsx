'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, TrendingUp, DollarSign, Upload, FileText, Settings, LogOut } from 'lucide-react';

const mainSection = [
  { icon: LayoutDashboard, label: 'Dashboard', meta: 'Overview', href: '/vendor-performance' },
];

const workflowsSection = [
  { icon: TrendingUp, label: 'Vendor Performance', meta: '3 vendors tracked', href: '/' },
  { icon: DollarSign, label: 'ROI Analysis', meta: 'Last updated: Today', href: '/roi-analysis' },
  { icon: Upload, label: 'Data Upload', meta: '2 datasets connected', href: '/data-upload' },
  { icon: FileText, label: 'Interpretation', meta: '1 new insight', href: '/interpretation' },
];

const accountSection = [
  { icon: Settings, label: 'Settings', meta: 'Preferences', href: '/settings' },
];

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/' && pathname === '/') return true;
    if (href !== '/' && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 flex flex-col z-50">
      {/* Logo */}
      <div className="px-5 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <img 
            src="/logo.png" 
            alt="ReTrace Logo" 
            width={32}
            height={32}
            className="rounded-lg flex-shrink-0"
          />
          <span className="font-semibold text-gray-900 text-lg">ReTrace</span>
        </div>
      </div>

      {/* Main Section */}
      <div className="pt-6 pb-3">
        <div className="px-5 mb-3">
          <h3 className="text-xs text-gray-500 font-semibold tracking-wider">MAIN</h3>
        </div>
        {mainSection.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className={`px-5 py-2 block transition-colors ${
              isActive(item.href)
                ? 'bg-indigo-50 border-r-2 border-indigo-600' 
                : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <item.icon className={`w-4 h-4 ${isActive(item.href) ? 'text-indigo-600' : 'text-gray-500'}`} />
              <div className="flex-1">
                <div className={`text-sm ${isActive(item.href) ? 'text-indigo-600 font-medium' : 'text-gray-900'}`}>
                  {item.label}
                </div>
                <div className="text-xs text-gray-500">{item.meta}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200"></div>

      {/* Workflows Section */}
      <div className="pt-6 pb-3">
        <div className="px-5 mb-3">
          <h3 className="text-xs text-gray-500 font-semibold tracking-wider">WORKFLOWS</h3>
        </div>
        {workflowsSection.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className={`px-5 py-2 block transition-colors ${
              isActive(item.href)
                ? 'bg-indigo-50 border-r-2 border-indigo-600' 
                : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <item.icon className={`w-4 h-4 ${isActive(item.href) ? 'text-indigo-600' : 'text-gray-500'}`} />
              <div className="flex-1">
                <div className={`text-sm ${isActive(item.href) ? 'text-indigo-600 font-medium' : 'text-gray-900'}`}>
                  {item.label}
                </div>
                <div className="text-xs text-gray-500">{item.meta}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200"></div>

      {/* Account Section */}
      <div className="pt-6 pb-3 flex-1">
        <div className="px-5 mb-3">
          <h3 className="text-xs text-gray-500 font-semibold tracking-wider">ACCOUNT</h3>
        </div>
        {accountSection.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className={`px-5 py-2 block transition-colors ${
              isActive(item.href)
                ? 'bg-indigo-50 border-r-2 border-indigo-600' 
                : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <item.icon className={`w-4 h-4 ${isActive(item.href) ? 'text-indigo-600' : 'text-gray-500'}`} />
              <div className="flex-1">
                <div className={`text-sm ${isActive(item.href) ? 'text-indigo-600 font-medium' : 'text-gray-900'}`}>
                  {item.label}
                </div>
                <div className="text-xs text-gray-500">{item.meta}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Log Out at Bottom */}
      <div className="border-t border-gray-200 mt-auto">
        <div className="px-5 py-3 cursor-pointer transition-colors hover:bg-gray-50">
          <div className="flex items-center gap-3">
            <LogOut className="w-4 h-4 text-gray-500" />
            <div className="flex-1">
              <div className="text-sm text-gray-900">Log Out</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

