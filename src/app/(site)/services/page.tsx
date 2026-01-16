import About from "@/components/About";
import Breadcrumb from "@/components/Common/Breadcrumb";
import Team from "@/components/Team";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | TechRent – Premium IT Equipment Rental Solutions",
  description: "Learn about TechRent, your trusted partner for short-term and long-term IT hardware rentals for businesses, events, and enterprises.",
};

const ServicePage = () => {
  const servicesData = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 size-8 mt-4">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M6 9v12" />
          <path d="M18 9v12" />
          <rect x="8" y="3" width="8" height="5" rx="1" />
        </svg>
      ),
      title: "Hardware Solutions & Services",
      description:
        "Comprehensive hardware support including motherboards, screens, batteries, RAM, keyboards, BGA ICs, and accessories for all major laptop & desktop brands.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 size-8 mt-4">
          <path d="M14 2a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h8Z" />
          <path d="M18 22a4 4 0 0 0 4-4v-2a4 4 0 0 0-4-4H10a4 4 0 0 0-4 4v2a4 4 0 0 0 4 4h8Z" />
          <path d="M12 10v4" />
        </svg>
      ),
      title: "Software Solutions & Services",
      description:
        "Custom software development tailored to your business needs—scalable, secure, and built for efficiency.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 size-8 mt-4">
          <circle cx="12" cy="8" r="7" />
          <path d="M8.21 13.89A4 4 0 0 0 12 16a4 4 0 0 0 3.79-2.11" />
          <path d="M12 16v4" />
          <path d="M10 20h4" />
        </svg>
      ),
      title: "Networking Solutions & Services",
      description:
        "End-to-end network infrastructure: LAN, WAN, wireless, and fiber optic setups for seamless connectivity and performance.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 size-8 mt-4">
          <path d="M2 12h20" />
          <path d="M12 2v20" />
          <path d="m14 10-4 4-4-4" />
        </svg>
      ),
      title: "Onsite Support Service",
      description:
        "Fast, reliable onsite assistance for laptops, desktops, servers, workstations, and new equipment installation or demos.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 size-8 mt-4">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9.5 9h5" />
          <path d="M9.5 13h5" />
        </svg>
      ),
      title: "Warranty Support Services",
      description:
        "Authorized warranty support on behalf of leading OEMs/ODMs—ensuring genuine service and rapid resolution.",
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 size-8 mt-4">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
      title: "Annual Maintenance Contract",
      description:
        "Year-round proactive maintenance for your entire IT infrastructure—maximize uptime and minimize disruptions.",
    },
  ];
  return (
    <>
     
    <main className="dark:bg-dark relative z-10 overflow-hidden pb-[60px] pt-[120px] md:pt-[130px] lg:pt-[160px]">
     <section className="w-full mx-4">
          <h1 className="text-start text-5xl leading-[68px] md:text-6xl md:leading-[80px] font-semibold max-w-4xl text-slate-900">
            End-to-End IT Rental & Support
          </h1>
          <p className="text-start text-base text-slate-700 max-w-lg mt-2">
            End-to-From hardware and software to networking and onsite support—we’ve got your IT needs covered.IT Rental & Support          </p>
     </section>
      <section>
       
        <div className="flex flex-wrap items-start justify-center gap-6 md:gap-8 mt-12 px-6">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className={`hover:-translate-y-1 transition duration-300 transform ${index === 2 || index === 5 ? 'p-px rounded-[13px] bg-gradient-to-br from-[#9544FF] to-[#223B60]' : ''}`}
            >
              <div className="p-6 rounded-xl space-y-4 border border-slate-800 bg-slate-950 max-w-xs w-full">
                {service.icon}
                <h3 className="text-base font-medium text-white">{service.title}</h3>
                <p className="text-slate-400 text-sm line-clamp-3">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="my-10">
        <div className="relative mx-auto max-w-5xl px-4">
          <div className="absolute -z-50 size-[400px] -top-10 -left-20 aspect-square rounded-full bg-indigo-500/30 blur-3xl"></div>
          <p className="text-slate-800 text-lg text-left max-w-3xl">
            TechRent helps businesses scale faster by providing flexible, on-demand access to high-performance IT equipment—without the upfront cost or long-term commitment.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 mt-8 gap-10">
            <div className="md:col-span-2">
              <img
                alt="IT rental equipment showcase"
                src="https://plus.unsplash.com/premium_photo-1764695489883-bdf31ac700ba?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDQ3fHx8ZW58MHx8fHx8"
              />
            </div>
            <div className="md:col-span-1">
              <img
                alt="Laptops and servers ready for rental"
                className="hover:-translate-y-0.5 transition duration-300"
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&auto=format&fit=crop&q=60"
              />
              <h3 className="text-[24px]/7.5 text-slate-800 font-medium mt-6">
                Reliable Hardware. Flexible Terms. Instant Deployment.
              </h3>
              <p className="text-slate-600 mt-2">
                From one-day event setups to multi-year enterprise deployments, we deliver tested, secure, and fully configured IT gear—on time, every time.
              </p>
              <a
                href="/contact"
                className="group flex items-center gap-2 mt-4 text-indigo-600 hover:text-indigo-700 transition"
              >
                Learn more about our services
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-arrow-up-right size-5 group-hover:translate-x-0.5 transition duration-300"
                  aria-hidden="true"
                >
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="flex flex-col items-center justify-center mx-auto max-md:mx-2 max-md:px-2 max-w-5xl w-full text-center rounded-2xl py-20 md:py-24 bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/banners/image-2.png')] bg-cover bg-center bg-no-repeat">
        <h1 className="text-2xl md:text-3xl font-medium text-white max-w-2xl">
          Scale Your Tech Infrastructure Without Buying a Single Device
        </h1>
        <div className="h-[3px] w-32 my-1 bg-gradient-to-l from-transparent to-white"></div>
        <p className="text-sm md:text-base text-white max-w-xl">
          Rent laptops, servers, networking gear, and more—configured to your specs, delivered fast, and supported end-to-end.
        </p>
        <button className="px-10 py-3 mt-4 text-sm bg-white hover:scale-105 transition duration-300 rounded-full">
          Get a Free Quote
        </button>
      </section>
    </main>
    </>
  );
};

export default ServicePage;