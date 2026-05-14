function SearchBar({

  search,
  setSearch,
  getRecipes

}) {

  return (

    <div className="search-box">

      <input
        type="text"
        placeholder="Search recipes..."
        value={search}

        onChange={(e) =>
          setSearch(e.target.value)
        }

        onKeyDown={(e) => {

          if (e.key === "Enter") {
            getRecipes();
          }

        }}
      />

      <button onClick={getRecipes}>
        Search
      </button>

    </div>

  );
}

export default SearchBar;