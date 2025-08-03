import React from 'react';
import { Bell, Search, Calendar, Filter } from 'lucide-react';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-black">{title}</h1>
          <p className="text-sm text-gray-600">
            Last updated: {new Date().toLocaleString()}
          </p>
        </div>

        <div className="flex items-center space-x-4">
          {/* Global Filters */}
          <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-2">
            <Filter size={16} className="text-gray-500" />
            <select className="border-none bg-transparent text-sm focus:outline-none">
              <option>All Products</option>
              <option>Budweiser</option>
              <option>Corona</option>
              <option>Stella Artois</option>
            </select>
          </div>

          <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-2">
            <Calendar size={16} className="text-gray-500" />
            <select className="border-none bg-transparent text-sm focus:outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>This Quarter</option>
            </select>
          </div>

          <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-2">
            <Search size={16} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search..."
              className="border-none bg-transparent text-sm focus:outline-none w-32"
            />
          </div>

          <button className="relative p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <Bell size={20} className="text-gray-600" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}