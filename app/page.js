export default function Page() {
  const greeting =
    process.env.NEXT_PUBLIC_GREETING || "Next.js يعمل على Alibaba ECS";
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#0a0a0a",
        color: "#ededed",
      }}
    >
      <div style={{ textAlign: "center", padding: 24 }}>
        <h1 style={{ fontSize: "2.5rem", margin: 0 }}>🚀 Hello from Deploy.sa</h1>
        <p style={{ color: "#6366F1", fontSize: "1.1rem" }}>
          تم النشر بنجاح عبر خط الأنابيب الحقيقي
        </p>
        <p style={{ color: "#8b8b8b" }}>{greeting}</p>
      </div>
    </main>
  );
}
