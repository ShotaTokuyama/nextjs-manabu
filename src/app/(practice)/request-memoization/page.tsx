import DynamicServerDataFetch from "@/components/DynamicServerDataFetch";
import RequestMemoization from "@/components/RequestMemoization";
import Box from "@/components/Box";
import React from "react";

const RequestMemoizationPage = () => {
  return (
    <Box>
      <h1>Request Memoization Page</h1>
      <DynamicServerDataFetch />
      <RequestMemoization />
    </Box>
  );
};

export default RequestMemoizationPage;
