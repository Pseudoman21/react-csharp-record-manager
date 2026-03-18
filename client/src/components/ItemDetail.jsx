import { useRecordForm } from '../hooks/useRecordForm'

const FIELDS = ['name', 'category', 'status', 'description']

export const ItemDetail = ({ selectedRecord, onSave }) => {
  const { formData, saveStatus, handleChange, handleSave } = useRecordForm(selectedRecord, onSave)

  return (
    <div className='detail-panel'>
      {selectedRecord === null ? (
        <p className='msg'>Select a record to edit.</p>
      ) : (
        <>
          <h2>Edit Record #{selectedRecord.id}</h2>
          {FIELDS.map(field => (
            <div key={field} className='field-group'>
              <label htmlFor={field}>
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              {field === 'description' ? (
                <textarea
                  id={field}
                  name={field}
                  value={formData[field] ?? ''}
                  onChange={handleChange}
                  rows={4}
                />
              ) : (
                <input
                  id={field}
                  name={field}
                  value={formData[field] ?? ''}
                  onChange={handleChange}
                />
              )}
            </div>
          ))}
          <button onClick={handleSave}>Save</button>
          {saveStatus && <span className='save-status'>{saveStatus}</span>}
        </>
      )}
    </div>
  )
}
