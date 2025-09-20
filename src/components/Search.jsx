import React from "react";

export default function Search({ search, setSearch }) {
  return (
    <>
      <div className="search">
        <div>
          <img src="/search.svg" alt="" />
          <input
            type="text"
            placeholder="Search Movies"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
    </>
  );1
}
