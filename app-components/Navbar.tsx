"use client";
import Link from "next/link";
import React from "react";
import { useCart } from "./CartContext";

export default function Navbar() {
  const { items } = useCart();
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div>
        <div className="navbar-brand">FoodDelivery</div>
        <div className="navbar-subtitle">Fast food delivery app</div>
      </div>
      <div className="navbar-actions">
        <Link href="/">Home</Link>
        <Link href="#cart">Cart ({totalCount})</Link>
      </div>
    </nav>
  );
}
