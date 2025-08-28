type SearchProps = {
  value?: string;
  onChange?: (value: string) => void;
};

const Search: React.FC<SearchProps> = ({ value = "", onChange }) => {
  return (
    <div className="w-full h-full bg-[#f3f3f5] rounded">
      <input
        type="text"
        placeholder="Search products..."
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="text-xs w-full px-5 py-2 outline-none auto-complete-off"
      />
    </div>
  );
};

export default Search;
