import React from "react";
import Box from "./Box";
import { resolve } from "path";

type Todo = {
  id: number;
  todo: string;
};
const DelayServerDataFetch = async () => {
  // new Promise → 「非同期の結果を表す箱を作る」
  // resolve → 「その箱に結果を入れて完了させるための関数」
  // setTimeout(resolve, 5000) → 「5秒後に完了させる」
  await new Promise((resolve) => setTimeout(resolve, 5000));
  const res = await fetch("https://dummyjson.com/todos/random", {
    cache: "no-store",
  });
  const todo: Todo = await res.json();
  return (
    <Box>
      <h2>Delay Server Data Fetch</h2>
      <dl>
        <dt>ID</dt>
        <dd>{todo.id}</dd>
        <dt>Todo</dt>
        <dd>{todo.todo}</dd>
      </dl>
    </Box>
  );
};

export default DelayServerDataFetch;
