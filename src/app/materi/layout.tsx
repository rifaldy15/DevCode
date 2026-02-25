import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function MateriLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />{" "}
      {/* We optionally modify Navbar for materi path if needed, but for now reuse */}
      <div className="flex-1 flex flex-col min-h-screen pt-[72px] md:pt-20">
        {children}
      </div>
      {/* Footer can be hidden specifically in the individual track layouts if we want app-like feel,
          but for now we keep it on the index page */}
    </>
  );
}
