import { cookies } from "next/headers";
import React from "react";
import Box from "./Box";

type PropsType = {
  text: string;
};

const DynamicServerComponent = async ({ text }: PropsType) => {
  const cookieStore = await cookies();
  const userName = cookieStore.get("userName")?.value ?? "名無し";
  return (
    <Box>
      <h2>Dynamic Server Component</h2>
      <p>{text}</p>
      <p>userName: {userName}</p>
    </Box>
  );
};

export default DynamicServerComponent;
