const rowToObj = (row) => {
  if (!row || typeof row !== 'object') return row
  const { id, ...rest } = row
  return { _id: id, ...rest }
}

const rowsToObj = (rows) => rows.map(rowToObj)

export { rowToObj, rowsToObj }