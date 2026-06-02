"use client";
import React from "react";
import FoodCard from "./FoodCard";
import { FoodItem } from "./data";

type FoodListProps = {
  foods: FoodItem[];
  onAdd: (food: FoodItem) => void;
};

export default function FoodList({ foods, onAdd }: FoodListProps) {
  if (foods.length === 0) {
    return <p>No items match your search or filter.</p>;
  }

  return (
    <div className="food-list-grid">
      {foods.map((food) => (
        <FoodCard key={food.id} food={food} onAdd={onAdd} />
      ))}
    </div>
  );
}
