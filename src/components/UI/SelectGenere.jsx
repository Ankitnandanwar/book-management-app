const SelectGenre = ({
  value,
  onChange,
  genres,
}) => {
  return (
    <div className="w-full md:w-55">

      <select
        value={value}
        onChange={onChange}
        className="
          h-11 w-full
          rounded-lg border border-gray-300
          bg-white
          px-4
          text-sm text-gray-700
          shadow-sm
          outline-none
          transition-all duration-200
          focus:border-blue-500
          focus:ring-4 focus:ring-blue-100
        "
      >

        <option value="">
          Filter by Genre
        </option>

        {genres.map((genre) => (
          <option
            key={genre}
            value={genre}
          >
            {genre}
          </option>
        ))}

      </select>

    </div>
  );
};

export default SelectGenre;