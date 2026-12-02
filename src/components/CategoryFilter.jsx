
function CategoryFilter({ categories, selected, onChange }) {

  return (

    <div className="filter-row">

      <label htmlFor="category">
        Filter by Category:
      </label>

      <select
        id="category"
        value={selected}
        onChange={(event) => onChange(event.target.value)}
      >

        {categories.map((category) => (

          <option key={category} value={category}>
            {category}
          </option>

        ))}

      </select>

    </div>

  );
}

export default CategoryFilter;
