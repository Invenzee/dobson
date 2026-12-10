import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import BookIntro from "@/components/sections/BookIntro";
import Explore from "@/components/sections/Explore";
import Author from "@/components/sections/Author";
import Quote from "@/components/sections/Quote";
import Methodology from "@/components/sections/Methodology";
import EbookDownload from "@/components/sections/EbookDownload";
import Blogs from "@/components/sections/Blogs";
import Testimonials from "@/components/sections/Testimonials";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BookIntro />
        <Explore />
        <Author />
        <Quote />
        <Methodology />
        <EbookDownload />
        <Blogs />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
