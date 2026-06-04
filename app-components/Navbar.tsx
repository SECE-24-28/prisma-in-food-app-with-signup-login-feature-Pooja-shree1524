"use client";
import Link from "next/link";
import React from "react";
import { useAuth } from "./AuthContext";
import { useCart } from "./CartContext";

export default function Navbar() {
  const { items } = useCart();
  const { user, loading, logout } = useAuth();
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
        {!loading && user ? (
          <>
            <span className="navbar-user">Hi, {user.name}</span>
            <button type="button" className="navbar-link-button" onClick={logout}>
              Log out
            </button>
          </>
        ) : !loading ? (
          <>
            <Link href="/login">Log in</Link>
            <Link href="/register">Sign up</Link>
          </>
        ) : null}
      </div>
    </nav>
  );
}
