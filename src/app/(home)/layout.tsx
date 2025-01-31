import Navbar from "@/modules/home/Navbar";
import Footer from "@/modules/Footer";
import NewLayout from "./newLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Navbar />
      <main>
        <NewLayout>{children}</NewLayout>
      </main>
      <Footer />
    </div>
  );
}
