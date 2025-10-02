import { refreshTodo } from "@/actions/refresh-todo";
import ActionWithActionState from "@/components/ActionWithActionState";
import ActionWithClient from "@/components/ActionWithClient";
import ActionWithServer from "@/components/ActionWithServer";
import Box from "@/components/Box";
import { ERROR_MESSAGES } from "@/constants";
import React from "react";

type PropsTypes = {
  searchParams: Promise<{
    errors: keyof typeof ERROR_MESSAGES | (keyof typeof ERROR_MESSAGES)[];
  }>;
};
const CallServerActionPage = ({ searchParams }: PropsTypes) => {
  return (
    <Box>
      <h1>Call Server Action Page</h1>
      <ActionWithServer searchParams={searchParams} />
      <ActionWithClient />
      <ActionWithActionState />
      <form action={refreshTodo}>
        <button type="submit">Refresh Todo</button>
      </form>
    </Box>
  );
};

export default CallServerActionPage;
