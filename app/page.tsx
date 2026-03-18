export default function Home() {
  return (
    <main className="w-screen h-screen overflow-hidden bg-black">
      <iframe 
        src="/index.html" 
        className="w-full h-full border-none"
        title="Editor Colaborativo"
      />
    </main>
  );
}
