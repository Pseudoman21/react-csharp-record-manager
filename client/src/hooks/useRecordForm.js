import { useState } from 'react'

export function useRecordForm(selectedRecord, onSave) {
  const [formData, setFormData] = useState(selectedRecord ? { ...selectedRecord } : {})
  const [saveStatus, setSaveStatus] = useState('')

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    setSaveStatus('Saving...')
    fetch(`http://localhost:5050/records/${selectedRecord.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(r => r.json())
      .then(updated => {
        onSave(updated)
        setSaveStatus('Saved!')
      })
      .catch(() => setSaveStatus('Error saving.'))
  }

  return { formData, saveStatus, handleChange, handleSave }
}
