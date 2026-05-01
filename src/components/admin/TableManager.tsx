'use client'

import { useState } from 'react'
import { Table } from '@/lib/supabase'
import { Plus, Edit, Trash2, Save, X, MapPin, Users } from 'lucide-react'

interface TableManagerProps {
  tables: Table[]
  onTablesChange: (tables: Table[]) => void
}

export function TableManager({ tables, onTablesChange }: TableManagerProps) {
  const [editingTable, setEditingTable] = useState<Table | null>(null)
  const [newTable, setNewTable] = useState<Partial<Table>>({
    table_number: tables.length + 1,
    capacity: 4,
    position_x: 0,
    position_y: 0,
    status: 'available'
  })

  const addTable = () => {
    const table: Table = {
      id: crypto.randomUUID(),
      restaurant_id: 'mock-restaurant-id',
      table_number: newTable.table_number || tables.length + 1,
      capacity: newTable.capacity || 4,
      position_x: newTable.position_x || 0,
      position_y: newTable.position_y || 0,
      status: 'available',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    onTablesChange([...tables, table])
    setNewTable({
      table_number: tables.length + 2,
      capacity: 4,
      position_x: 0,
      position_y: 0,
      status: 'available'
    })
  }

  const updateTable = (updatedTable: Table) => {
    onTablesChange(tables.map(table => 
      table.id === updatedTable.id ? updatedTable : table
    ))
    setEditingTable(null)
  }

  const deleteTable = (tableId: string) => {
    onTablesChange(tables.filter(table => table.id !== tableId))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800'
      case 'occupied': return 'bg-blue-100 text-blue-800'
      case 'reserved': return 'bg-yellow-100 text-yellow-800'
      case 'cleaning': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Table Management</h2>
        <div className="text-sm text-gray-500">
          Total tables: {tables.length} | 
          Available: {tables.filter(t => t.status === 'available').length}
        </div>
      </div>

      {/* Add New Table */}
      <div className="bg-white rounded-lg border shadow-sm p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Table</h3>
        <div className="grid grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Table Number</label>
            <input
              type="number"
              value={newTable.table_number}
              onChange={(e) => setNewTable({ ...newTable, table_number: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
            <input
              type="number"
              value={newTable.capacity}
              onChange={(e) => setNewTable({ ...newTable, capacity: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Position X</label>
            <input
              type="number"
              value={newTable.position_x}
              onChange={(e) => setNewTable({ ...newTable, position_x: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Position Y</label>
            <input
              type="number"
              value={newTable.position_y}
              onChange={(e) => setNewTable({ ...newTable, position_y: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
        <button
          onClick={addTable}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Table
        </button>
      </div>

      {/* Tables List */}
      <div className="bg-white rounded-lg border shadow-sm">
        <div className="p-4 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Existing Tables</h3>
        </div>
        <div className="divide-y">
          {tables.map((table) => (
            <div key={table.id} className="p-4">
              {editingTable?.id === table.id ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Table Number</label>
                      <input
                        type="number"
                        value={editingTable.table_number}
                        onChange={(e) => setEditingTable({ ...editingTable, table_number: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                      <input
                        type="number"
                        value={editingTable.capacity}
                        onChange={(e) => setEditingTable({ ...editingTable, capacity: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Position X</label>
                      <input
                        type="number"
                        value={editingTable.position_x}
                        onChange={(e) => setEditingTable({ ...editingTable, position_x: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Position Y</label>
                      <input
                        type="number"
                        value={editingTable.position_y}
                        onChange={(e) => setEditingTable({ ...editingTable, position_y: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateTable(editingTable)}
                      className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center gap-1"
                    >
                      <Save className="w-4 h-4" />
                      Save
                    </button>
                    <button
                      onClick={() => setEditingTable(null)}
                      className="px-3 py-1 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors flex items-center gap-1"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h4 className="font-semibold text-gray-900">Table {table.table_number}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(table.status)}`}>
                          {table.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{table.capacity} seats</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>Position: ({table.position_x}, {table.position_y})</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingTable(table)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteTable(table.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {tables.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <div className="text-lg font-medium mb-2">No tables configured</div>
          <div className="text-sm">Add your first table to get started</div>
        </div>
      )}
    </div>
  )
}
