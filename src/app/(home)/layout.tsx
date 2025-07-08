import Navbar from "@/modules/home/Navbar";
import Footer from "@/modules/Footer";
import NewLayout from "./newLayout";
import { ChatProvider } from "@/components/provider/ChatContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <ChatProvider>
        <Navbar />
        <main>
          <NewLayout>{children}</NewLayout>
        </main>
        <Footer />
      </ChatProvider>
    </div>
  );
}
