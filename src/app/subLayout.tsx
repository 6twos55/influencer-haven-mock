"use client"

import React from 'react';

export default function SubLayout({ children }: { children: React.ReactNode }) {
  return (
    <main>{children}</main>
  );
}
