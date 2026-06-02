"use client";
import React from "react";

type ControlsProps = {
  categories: string[];
  search: string;
  setSearch: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  sort: string;
  setSort: (value: string) => void;
};

export default function Controls({ categories, search, setSearch, category, setCategory, sort, setSort }: ControlsProps) {
  return (
    <div className="controls-row">
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search foods"
        className="controls-input"
      />
      <select value={category} onChange={(event) => setCategory(event.target.value)} className="controls-select">
        <option value="">All categories</option>
        {categories.map((categoryValue) => (
          <option key={categoryValue} value={categoryValue}>
            {categoryValue}
          </option>
        ))}
      </select>
      <select value={sort} onChange={(event) => setSort(event.target.value)} className="controls-select">
        <option value="">Sort</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name-asc">Name: A-Z</option>
        <option value="name-desc">Name: Z-A</option>
      </select>
    </div>
  );
}
