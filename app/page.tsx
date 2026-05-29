import SceneClient from "@/components/SceneClient";

export default function Home() {
  return (
    <main className="w-screen h-screen overflow-hidden relative">
      <SceneClient />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm opacity-60 pointer-events-none select-none">
        Drag to rotate · Scroll to zoom
      </div>
    </main>
  );
}
