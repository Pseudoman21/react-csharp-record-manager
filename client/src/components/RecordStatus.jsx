export const RecordStatus = ({ totalCount, selectedCount, countByStatus }) => {
  return (
    <div className='stats-bar'>
      <span>
        Total: <strong>{totalCount}</strong>
      </span>
      <span>
        Selected: <strong>{selectedCount}</strong>
      </span>
      {Object?.entries(countByStatus)?.map(([status, count]) => (
        <span key={status}>
          {status}: <strong>{count}</strong>
        </span>
      ))}
    </div>
  )
}
