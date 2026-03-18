export const Table = ({ records, selectedId, selectRow }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Category</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {records.map(r => (
          <tr
            key={r.id}
            className={r.id === selectedId ? 'selected' : ''}
            onClick={() => selectRow(r)}
          >
            <td>{r.id}</td>
            <td>{r.name}</td>
            <td>{r.category}</td>
            <td>{r.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
