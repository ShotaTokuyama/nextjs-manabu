import DelayServerDataFetch from "@/components/DelayServerDataFetch";
import Box from "@/components/Box";
import React from "react";

const StreamingSsrPage = () => {
  // throw new Error("Streaming SSR Page Error");
  return (
    <Box>
      <h1>Streaming SSR Page</h1>
      {/* データ取得に時間がかかる場合はSuspenseを使用するといい */}
      {/* もしくわ、loading.tsx */}
      {/* <Suspense fallback={<div>Loading...</div>}> */}
      <DelayServerDataFetch />
      {/* </Suspense> */}
    </Box>
  );
};

export default StreamingSsrPage;
