'use client'

import { useState } from 'react'
import { QrCode, ChefHat, Settings, Smartphone, Shield, Clock, Users, TrendingUp, ArrowRight } from 'lucide-react'

export default function Home() {
  const [selectedTable, setSelectedTable] = useState('101')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <QrCode className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">TablePoint</h1>
                <p className="text-sm text-gray-500">The Visual & Contactless Restaurant Ecosystem</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Demo Environment
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Transform Your Restaurant with Contactless Dining
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Bridge the gap between your customers' phones and your kitchen workflow with our 
            visual floor-plan dashboard, emphasizing Safety, Precision, and Speed.
          </p>
        </div>

        {/* Quick Demo Access */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Demo Access</h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Table ID (for Customer Menu)
              </label>
              <input
                type="text"
                value={selectedTable}
                onChange={(e) => setSelectedTable(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter table number"
              />
            </div>
            <a
              href={`/menu?table_id=${selectedTable}`}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 self-end"
            >
              <Smartphone className="w-4 h-4" />
              Open Menu
            </a>
          </div>
        </div>

        {/* Interface Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Customer Interface */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="bg-blue-600 p-4">
              <Smartphone className="w-8 h-8 text-white" />
              <h3 className="text-xl font-bold text-white mt-2">Customer Menu</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                Mobile-first interface for browsing menus, placing orders, and tracking delivery status.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  Contactless delivery options
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  Real-time order tracking
                </li>
                <li className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-500" />
                  Dietary preference filters
                </li>
              </ul>
              <a
                href={`/menu?table_id=${selectedTable}`}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                Try Customer Menu
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Kitchen Dashboard */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="bg-orange-600 p-4">
              <ChefHat className="w-8 h-8 text-white" />
              <h3 className="text-xl font-bold text-white mt-2">Kitchen Dashboard</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                Tablet-optimized dashboard with visual floor plan and order management system.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
                  Visual table status tracking
                </li>
                <li className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-orange-500" />
                  Kanban-style order management
                </li>
                <li className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  Safe drop confirmations
                </li>
              </ul>
              <a
                href="/kitchen"
                className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
              >
                Open Kitchen View
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Admin Portal */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="bg-purple-600 p-4">
              <Settings className="w-8 h-8 text-white" />
              <h3 className="text-xl font-bold text-white mt-2">Admin Portal</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                Desktop management interface for menu building, analytics, and restaurant settings.
              </p>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-purple-500" />
                  Drag-and-drop menu builder
                </li>
                <li className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  Comprehensive analytics
                </li>
                <li className="flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-blue-500" />
                  QR code generation
                </li>
              </ul>
              <a
                href="/admin"
                className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
              >
                Access Admin Panel
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Key Features</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <QrCode className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">QR Code Access</h4>
              <p className="text-sm text-gray-600">Zero-download instant menu access</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">Safety Protocol</h4>
              <p className="text-sm text-gray-600">Contactless delivery system</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">Real-time Updates</h4>
              <p className="text-sm text-gray-600">Live order status tracking</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">Analytics</h4>
              <p className="text-sm text-gray-600">Performance insights & metrics</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <QrCode className="w-6 h-6" />
            <span className="text-xl font-bold">TablePoint</span>
          </div>
          <p className="text-gray-400">
            Transforming restaurant dining through technology and safety
          </p>
          <div className="mt-4 text-sm text-gray-500">
            Demo Environment - For demonstration purposes only
          </div>
        </div>
      </footer>
    </div>
  )
}
