"use client"; // Client component

import React from "react";

const BackButton = () => {
  return (
    <button
      className="bg-[var(--color-primary)] hover:bg-[var(--color-accent)] text-white px-6 py-3 rounded-xl font-semibold transition"
      onClick={() => window.history.back()}
    >
      Back
    </button>
  );
};

export default BackButton;
