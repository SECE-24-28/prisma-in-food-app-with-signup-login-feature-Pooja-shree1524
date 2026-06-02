"use client";
import React from "react";
import { FoodItem } from "./data";

type FoodCardProps = {
  food: FoodItem;
  onAdd: (food: FoodItem) => void;
};

export default function FoodCard({ food, onAdd }: FoodCardProps) {
  const price = Number(food.price ?? 0);

  return (
    <div className="food-card">
      <div className="food-card-title">{food.name}</div>
      <div className="food-card-desc">{food.description}</div>
      <div className="food-card-price">${Number.isFinite(price) ? price.toFixed(2) : "0.00"}</div>
      <button className="food-card-button" onClick={() => onAdd(food)}>
        Add to cart
      </button>
    </div>
  );
}
