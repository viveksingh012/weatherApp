import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [change, setChange] = useState("");

  function handleChange(e) {
    setChange(e.target.value);
  }

  return (
    <nav>
      <h1>Weather App</h1>
      <input type="text" value={change} onChange={handleChange} />
      <button
        onClick={() => {
          // console.log(typeof setClick);
          // console.log(change);
          onSearch(change);
        }}
      >
        search
      </button>
    </nav>
  );
}

export default SearchBar;
