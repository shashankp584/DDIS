import Head from "next/head";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import AboutSnippet from "@/components/AboutSnippet";
import ProgramsOverview from "@/components/ProgramsOverview";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Head>
        <title>DDIS - Doon Defence International School</title>
        <meta name="description" content="Official website for Doon Defence International School, Dehradun." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <Navbar />
        <Hero />
        <Highlights />
        <AboutSnippet />
        <ProgramsOverview />
        <Testimonials />
      </main>
    </>
  );
}
