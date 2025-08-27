const Search = () => {
  return (
    <div className="w-full h-full bg-[#f3f3f5] rounded">
      <input
        type="text"
        placeholder="Search products..."
        className="text-xs w-full px-5 py-2 outline-none auto-complete-off "
      />
    </div>
  );
};

export default Search;
