import { Outlet } from "react-router";
import { Navbar } from "@/components/navbar";
import Footer from "@/components/footer";

export default function MarketingLayout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="w-full">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 ">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
