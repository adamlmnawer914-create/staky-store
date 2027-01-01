import React, { Suspense } from "react";
import { HomeClient } from "@/components/home/HomeClient";

async function StreamedHome() {
  await new Promise((resolve) => setImmediate(resolve));
  return <HomeClient />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
      <StreamedHome />
    </Suspense>
  );
}
