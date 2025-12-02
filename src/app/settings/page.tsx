'use client';

import React from 'react';
import { Settings, User, Bell, Shield, Database } from 'lucide-react';

export default function SettingsPage() {
  return (
    <main className="flex-1 p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Settings</h1>
        <p className="text-sm text-gray-500">Manage your account preferences and configuration.</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-200">
          <button className="px-6 py-4 text-sm font-medium text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50">General</button>
          <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50">Notifications</button>
          <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50">Integrations</button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-start gap-4 p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
              <User className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Profile Information</h3>
              <p className="text-sm text-gray-500">Update your name, email, and role.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
              <Bell className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Notification Preferences</h3>
              <p className="text-sm text-gray-500">Choose what updates you want to receive.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
              <Database className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Data Sources</h3>
              <p className="text-sm text-gray-500">Manage connected databases and CSV imports.</p>
            </div>
          </div>

           <div className="flex items-start gap-4 p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
              <Shield className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Security</h3>
              <p className="text-sm text-gray-500">Change password and 2FA settings.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
