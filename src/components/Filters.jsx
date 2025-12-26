export default function Filters({
  status,
  setStatus,
  search,
  setSearch,
  sort,
  setSort
}) {
  return (
    <div className="card filters">
      <div className="form-group" style={{ marginBottom: 0 }}>
        <label htmlFor="filter-status" style={{ marginBottom: "6px", fontSize: "0.875rem" }}>
          Filter by Status
        </label>
        <select 
          id="filter-status"
          value={status} 
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All Tasks</option>
          <option value="Pending">Pending</option>
          <option value="Done">Done</option>
        </select>
      </div>

      <div className="form-group" style={{ marginBottom: 0 }}>
        <label htmlFor="search-input" style={{ marginBottom: "6px", fontSize: "0.875rem" }}>
          Search Tasks
        </label>
        <input
          id="search-input"
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="form-group" style={{ marginBottom: 0 }}>
        <label htmlFor="sort-select" style={{ marginBottom: "6px", fontSize: "0.875rem" }}>
          Sort By
        </label>
        <select 
          id="sort-select"
          value={sort} 
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="date">📅 Due Date</option>
          <option value="name">🔤 Name (A-Z)</option>
        </select>
      </div>
    </div>
  );
}
