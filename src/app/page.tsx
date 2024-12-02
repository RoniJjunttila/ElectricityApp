import PriceChart from "./PriceChart";
import * as React from "react";
import Footer from "./footer";
import Header from "./Header";
import AdditionalInformation from "@/components/AdditionalInformation";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden">
      <Header />
      <main className="flex-grow flex justify-center bg-muted/20">
        <div className="flex flex-col items-center gap-1 w-full max-w-6xl px-4">
          <div className="sm:w-full md:w-full lg:w-full">
            <PriceChart />
          </div>
          <div className="sm:w-full md:w-full lg:w-full flex justify-center">
            <AdditionalInformation />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
