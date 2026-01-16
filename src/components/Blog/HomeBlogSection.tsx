import SectionTitle from "../Common/SectionTitle";
import SingleBlog from "./SingleBlog";

const HomeBlogSection = ({ posts }: any) => {
  return (
    <section className="bg-white pb-10 pt-20 dark:bg-dark lg:pb-20 lg:pt-[120px]">
      <h1 className="text-3xl font-semibold text-center mx-auto">Our Top Services</h1>
      <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">A visual collection of our most recent works -
        each piece crafted with intention, emotion, and style.</p>

      <div className="flex items-center gap-6 h-[400px] w-full max-w-5xl mt-10 mx-auto">
        <div className="rounded-lg relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full">
          <img className="h-full w-full object-cover object-center"
            src="/images/blog/pams-desk.jpg"
            alt="image" />
          <div
            className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <h1 className="text-3xl">Desktops</h1>
            <p className="text-sm">High-Performance Desktops. Zero Ownership Hassle.</p>

          </div>
        </div>
        <div className="rounded-lg relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full">
          <img className="h-full w-full object-cover object-right"
            src="/images/blog/pams-lap.jpg"
            alt="image" />
          <div
            className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <h1 className="text-3xl">Laptops</h1>
            <p className="text-sm">Reliable Laptop Rentals for Modern Workplaces.</p>

          </div>
        </div>
        <div className="rounded-lg relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full">
          <img className="h-full w-full object-cover object-center"
            src="/images/blog/pams-server.jpg"
            alt="image" />
          <div
            className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <h1 className="text-3xl">Servers</h1>
            <p className="text-sm">High-Performance Servers for Mission-Critical Workloads</p>

          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeBlogSection;
