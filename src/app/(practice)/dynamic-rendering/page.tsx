import React from "react";
import Box from "@/components/Box";
import DynamicServerComponent from "@/components/DynamicServerComponent";
import StaticClientComponent from "@/components/StaticClientComponent";
import Link from "next/link";

const DynamicRenderingPage = () => {
  return (
    <Box>
      <h1>Dynamic Rendering Page</h1>
      <DynamicServerComponent text="DynamicServerComponentへのProps" />
      <StaticClientComponent text="StaticClientComponentへのProps" />
      <Link href="/static-rendering">Go to Static Rendering</Link>
    </Box>
  );
};

export default DynamicRenderingPage;
