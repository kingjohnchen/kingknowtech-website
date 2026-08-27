import './Pagination.css'

interface PaginationProps {
  current: number
  total: number
  pageSize: number
  onChange: (page: number) => void
}

export function Pagination({ current, total, pageSize, onChange }: PaginationProps) {
  const totalPages = Math.ceil(total / pageSize)

  if (totalPages <= 1) return null

  const getPages = () => {
    const pages: (number | string)[] = []
    const delta = 2

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
      return pages
    }

    pages.push(1)
    if (current > delta + 1) pages.push('...')

    const start = Math.max(2, current - delta)
    const end = Math.min(totalPages - 1, current + delta)
    for (let i = start; i <= end; i++) pages.push(i)

    if (current < totalPages - delta) pages.push('...')
    pages.push(totalPages)

    return pages
  }

  return (
    <div className="pagination">
      <button
        className="pagination-btn"
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
      >
        &lt;
      </button>
      {getPages().map((page, index) =>
        typeof page === 'string' ? (
          <span key={`ellipsis-${index}`} className="pagination-ellipsis">
            ...
          </span>
        ) : (
          <button
            key={page}
            className={`pagination-btn ${page === current ? 'active' : ''}`}
            onClick={() => onChange(page)}
          >
            {page}
          </button>
        )
      )}
      <button
        className="pagination-btn"
        disabled={current === totalPages}
        onClick={() => onChange(current + 1)}
      >
        &gt;
      </button>
    </div>
  )
}
