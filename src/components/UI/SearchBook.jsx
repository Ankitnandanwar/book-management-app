const SearchBook = ({
  value,
  onChange,
}) => {
  return (
    <div className="w-full md:max-w-sm">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Search by title or author..."
        className="
          h-11 w-full
          rounded-lg border border-gray-300
          bg-white
          px-4
          text-sm text-gray-700
          shadow-sm
          outline-none
          transition-all duration-200
          placeholder:text-gray-400
          focus:border-blue-500
          focus:ring-4 focus:ring-blue-100
        "
      />
    </div>
  );
};

export default SearchBook;