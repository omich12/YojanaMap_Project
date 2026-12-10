import { Search } from 'lucide-react'

function CareerFilter({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
}) {
  const options = ['All', ...categories]

  return (
    <div>
      <div className="relative max-w-2xl">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search careers or skills..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-[#6B9A38]"
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {options.map((item) => (
          <button
            key={item}
            onClick={() => onCategoryChange(item)}
            className={
              category === item
                ? 'rounded-full bg-[#3D5A1E] px-5 py-2 text-sm font-medium text-white'
                : 'rounded-full border border-gray-200 bg-white px-5 py-2 text-sm font-medium text-gray-600 transition hover:border-[#6B9A38]'
            }
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  )
}

export default CareerFilter
