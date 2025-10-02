import ClientDataFetch from "@/components/ClientDataFetch";
// import StaticServerDataFetch from "@/components/StaticServerDataFetch";
import Box from "@/components/Box";
import React from "react";
import DynamicServerDataFetch from "@/components/DynamicServerDataFetch";

const DataFetchPage = () => {
  return (
    <Box>
      <h1>Data Fetch Page</h1>
      {/* <StaticServerDataFetch /> */}
      <DynamicServerDataFetch />
      <ClientDataFetch />
    </Box>
  );
};

export default DataFetchPage;
