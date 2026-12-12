import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// The public site's chrome. The admin panel sits outside this group, so it
// gets neither the navbar nor the footer.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
