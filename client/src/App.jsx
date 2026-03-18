import { useState, useEffect } from 'react'
import './index.css'
import { Table } from './components/Table'
import { ItemDetail } from './components/ItemDetail'
import { RecordStatus } from './components/RecordStatus'

export default function App () {
  const [records, setRecords] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://localhost:5050/records')
      .then(r => r.json())
      .then(data => {
        setRecords(data)
        setLoading(false)
      })
      .catch(e => {
        setError(e.message)
        setLoading(false)
      })
  }, [])

  const selectedRecord = records.find(r => r.id === selectedId) ?? null

  const handleSave = updated => {
    setRecords(prev => prev.map(r => r.id === updated.id ? updated : r))
  }

  const totalCount = records.length
  const selectedCount = selectedId !== null ? 1 : 0
  const countByStatus = records.reduce((acc, r) => {
    acc[r.status] = (acc[r.status] ?? 0) + 1
    return acc
  }, {})

  return (
    <div className='app'>
      <h1>Record Manager</h1>

      <RecordStatus
        totalCount={totalCount}
        selectedCount={selectedCount}
        countByStatus={countByStatus}
      />

      {loading && <p className='msg'>Loading…</p>}
      {error && <p className='msg error'>Error: {error}</p>}

      <div className='layout'>
        <div className='list-container'>
          <Table
            records={records}
            selectedId={selectedId}
            selectRow={r => setSelectedId(r.id)}
          />
        </div>

        <ItemDetail
          key={selectedId}
          selectedRecord={selectedRecord}
          onSave={handleSave}
        />
      </div>
    </div>
  )
}
