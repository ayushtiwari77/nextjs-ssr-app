export const dynamic = "force-dynamic";
async function getTime() {
  return new Date().toLocaleTimeString();
}

export default async function Home() {
  const time = await getTime();

  return (
    <main style={{ padding: "40px" }}>
      <h1>Pure SSR Next.js App</h1>
      <p>Server Time: {time}</p>
    </main>
  );
}
