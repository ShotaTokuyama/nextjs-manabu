import React from "react";
import Box from "@/components/Box";
import StaticServerComponent from "@/components/StaticServerComponent";
import StaticClientComponent from "@/components/StaticClientComponent";
import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import { logout } from "@/actions/logout";
import { notFound, redirect } from "next/navigation";

const StaticRenderingPage = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value ?? "なし";
  if (token !== "abc") notFound();
  return (
    <Box>
      <h1>Static Rendering Page</h1>
      <p>{token}</p>
      <StaticServerComponent text="StaticServerComponentへのProps" />
      <StaticClientComponent text="StaticClientComponentへのProps" />
      <Image src="/150x150.png" width={150} height={150} alt="サンプル画像" />
      <Link href="/practice/streaming-ssr" prefetch={true}>
        Go to Streaming SSR
      </Link>
      <Link href="/dynamic-rendering">Go to Dynamic Rendering</Link>
      <Link href="/intercepting-route">Go to Intercepting Route</Link>
      <form action={logout}>
        <button type="submit">Logout</button>
      </form>
    </Box>
  );
};

export default StaticRenderingPage;
