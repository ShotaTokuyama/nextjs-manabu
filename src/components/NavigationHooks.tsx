"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import Box from "./Box";

const NavigationHooks = () => {
  const router = useRouter();
  const pathName = usePathname();
  const pushStaticRendering = () => {
    router.push("/static-rendering");
  };
  const replaceStaticRendering = () => {
    router.replace("/static-rendering");
  };
  const refresh = () => {
    router.refresh();
  };
  return (
    <Box>
      <h2>Navigation Hooks</h2>
      <button
        onClick={pushStaticRendering}
        className={pathName === "/static-rendering" ? "underline" : ""}
      >
        Go to Static Rendering(push)
      </button>
      <button onClick={replaceStaticRendering}>
        Go to Static Rendering(replace)
      </button>
      <button onClick={refresh}>Refresh</button>
    </Box>
  );
};

export default NavigationHooks;
