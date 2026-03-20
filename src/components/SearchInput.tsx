"use client";


type Params = {
    searchQuery: string;
    setSearchQuery : React.Dispatch<React.SetStateAction<string>>;
}

const SearchInput = ({searchQuery,setSearchQuery}: Params) => {
  return (
    <input
      type="text"
      placeholder="Buscar productos..."
      onChange={(e) => setSearchQuery(e.target.value)}
      className="w-full p-2 border rounded-md"
    />
  );
}

export default SearchInput;