'use client'

import { useState } from 'react'
import { Table, Restaurant } from '@/lib/supabase'
import { Download, QrCode, ExternalLink } from 'lucide-react'

interface QRGeneratorProps {
  tables: Table[]
  restaurant: Restaurant | null
}

export function QRGenerator({ tables, restaurant }: QRGeneratorProps) {
  const [selectedTables, setSelectedTables] = useState<string[]>([])
  const [qrFormat, setQrFormat] = useState<'png' | 'svg'>('png')
  const [qrSize, setQrSize] = useState<number>(256)

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'
  const menuUrl = (tableId: string) => `${baseUrl}/menu?table_id=${tableId}`

  const toggleTableSelection = (tableId: string) => {
    setSelectedTables(prev => 
      prev.includes(tableId) 
        ? prev.filter(id => id !== tableId)
        : [...prev, tableId]
    )
  }

  const selectAllTables = () => {
    setSelectedTables(tables.map(table => table.id))
  }

  const clearSelection = () => {
    setSelectedTables([])
  }

  const downloadQRCodes = async () => {
    // TODO: Implement actual QR code generation and download
    // For now, we'll create a simple text file with URLs
    const urls = selectedTables.map(tableId => {
      const table = tables.find(t => t.id === tableId)
      return `Table ${table?.table_number}: ${menuUrl(tableId)}`
    }).join('\n')

    const blob = new Blob([urls], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `tablepoint-qr-codes-${restaurant?.name || 'restaurant'}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">QR Code Generator</h2>
        <div className="text-sm text-gray-500">
          Generate QR codes for {tables.length} tables
        </div>
      </div>

      {/* Settings */}
      <div className="bg-white rounded-lg border shadow-sm p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">QR Code Settings</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Format</label>
            <select
              value={qrFormat}
              onChange={(e) => setQrFormat(e.target.value as 'png' | 'svg')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="png">PNG</option>
              <option value="svg">SVG</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Size (pixels)</label>
            <select
              value={qrSize}
              onChange={(e) => setQrSize(parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="128">128x128</option>
              <option value="256">256x256</option>
              <option value="512">512x512</option>
              <option value="1024">1024x1024</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Base URL</label>
            <input
              type="text"
              value={baseUrl}
              readOnly
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
        </div>
      </div>

      {/* Table Selection */}
      <div className="bg-white rounded-lg border shadow-sm p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Select Tables</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={selectAllTables}
              className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
            >
              Select All
            </button>
            <button
              onClick={clearSelection}
              className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700 transition-colors"
            >
              Clear
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {tables.map((table) => (
            <label
              key={table.id}
              className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                selectedTables.includes(table.id)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <input
                type="checkbox"
                checked={selectedTables.includes(table.id)}
                onChange={() => toggleTableSelection(table.id)}
                className="mr-3"
              />
              <div>
                <div className="font-medium text-gray-900">Table {table.table_number}</div>
                <div className="text-sm text-gray-500">{table.capacity} seats</div>
              </div>
            </label>
          ))}
        </div>

        {selectedTables.length > 0 && (
          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {selectedTables.length} table{selectedTables.length !== 1 ? 's' : ''} selected
            </div>
            <button
              onClick={downloadQRCodes}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download QR Codes
            </button>
          </div>
        )}
      </div>

      {/* Preview */}
      {selectedTables.length > 0 && (
        <div className="bg-white rounded-lg border shadow-sm p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
          <div className="grid grid-cols-2 gap-4">
            {selectedTables.slice(0, 4).map((tableId) => {
              const table = tables.find(t => t.id === tableId)
              const url = menuUrl(tableId)
              
              return (
                <div key={tableId} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">Table {table?.table_number}</h4>
                    <QrCode className="w-5 h-5 text-gray-400" />
                  </div>
                  
                  {/* QR Code Placeholder */}
                  <div className="w-32 h-32 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg mx-auto mb-3 flex items-center justify-center">
                    <QrCode className="w-8 h-8 text-gray-400" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-xs text-gray-600 break-all">
                      <strong>URL:</strong> {url}
                    </div>
                    <button
                      onClick={() => copyToClipboard(url)}
                      className="w-full px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors flex items-center justify-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Copy URL
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
          
          {selectedTables.length > 4 && (
            <div className="text-center mt-4 text-sm text-gray-500">
              And {selectedTables.length - 4} more tables...
            </div>
          )}
        </div>
      )}

      {tables.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <div className="text-lg font-medium mb-2">No tables available</div>
          <div className="text-sm">Create tables first to generate QR codes</div>
        </div>
      )}
    </div>
  )
}
