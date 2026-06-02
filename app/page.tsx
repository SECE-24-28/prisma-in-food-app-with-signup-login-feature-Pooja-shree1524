"use client";
import React, { useState, useEffect } from "react";
import { searchFoods } from "../app-components/searchFoods";
import { filterFoods } from "../app-components/filterFoods";
import { sortFoods } from "../app-components/sortFoods";
import Controls from "../app-components/Controls";
import FoodList from "../app-components/FoodList";
import FoodCart from "../app-components/FoodCart";
import { useCart } from "../app-components/CartContext";

type FoodItem = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
};

export default function Home() {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchFoods() {
      try {
        const response = await fetch("/api/foods");
        const data = await response.json();
        setFoods(
          data.map((food: any) => ({
            ...food,
            price: Number(food.price ?? 0),
          }))
        );
      } catch (error) {
        console.error("Error fetching foods:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchFoods();
  }, []);

  const categories = [] as string[];
  for (const food of foods) {
    if (!categories.includes(food.category)) {
      categories.push(food.category);
    }
  }

  let visibleFoods = searchFoods(foods, search);
  visibleFoods = filterFoods(visibleFoods, category);
  visibleFoods = sortFoods(visibleFoods, sort);

  function handleAdd(food: FoodItem) {
    addToCart({ id: food.id, name: food.name, price: food.price });
  }

  if (loading) {
    return <main className="page-main"><p>Loading foods...</p></main>;
  }

  return (
    <main className="page-main">
      <section className="hero-section">
        <div className="hero-title">FoodDelivery</div>
      </section>
      <section className="content-section">
        <Controls
          categories={categories}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
        />
        <FoodList foods={visibleFoods} onAdd={handleAdd} />
        <FoodCart />
      </section>
    </main>
  );
}
