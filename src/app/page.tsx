"use client";

import React from "react";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  description: string;
};

const jobs: Job[] = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechCorp",
    location: "Remote",
    salary: "PKR 250,000 - 350,000",
    description: "Looking for an experienced React/Next.js developer to join our team."
  },
  {
    id: 2,
    title: "UI/UX Designer",
    company: "Creative Minds",
    location: "Lahore, Pakistan",
    salary: "PKR 150,000 - 250,000",
    description: "Design intuitive and beautiful web and mobile interfaces."
  },
  {
    id: 3,
    title: "Full Stack Developer",
    company: "InnovateX",
    location: "Karachi, Pakistan",
    salary: "PKR 200,000 - 300,000",
    description: "Work on cutting-edge web applications with Next.js & Node.js."
  }
];

const Page = () => {
  return (
    <div className="font-sans scroll-smooth relative">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-50 transition-all duration-300 hover:shadow-xl">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-indigo-600 animate-pulse bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">
            HighClassJobs
          </h1>
          <div className="space-x-6">
            <a href="#home" className="hover:text-indigo-600 transition-colors">Home</a>
            <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
            <a href="#jobs" className="hover:text-indigo-600 transition-colors">Jobs</a>
            <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex items-center justify-center text-white px-6 relative overflow-hidden bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500"
      >
        {/* Animated background shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute bg-purple-400 opacity-30 w-72 h-72 rounded-full -top-16 -left-16 animate-blob"></div>
          <div className="absolute bg-pink-400 opacity-30 w-96 h-96 rounded-full -bottom-24 -right-24 animate-blob animation-delay-2000"></div>
          <div className="absolute bg-indigo-400 opacity-30 w-64 h-64 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative text-center max-w-2xl animate-fadeIn">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 animate-textGlow">
            Find Your Dream Job
          </h2>
          <p className="mb-6 text-lg md:text-xl">Connecting top talent with high-class startups and companies.</p>
          <a
            href="#jobs"
            className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-gray-100 hover:scale-105 transform transition-all duration-300"
          >
            Explore Jobs
          </a>
        </div>
      </section>

      {/* About / Founder Section */}
      <section id="about" className="py-20 bg-gray-100 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <img
            src="/founder.jpg"
            alt="Founder"
            className="w-64 h-64 object-cover rounded-full shadow-lg transform hover:scale-105 transition-all duration-500"
          />
          <div className="animate-fadeInRight">
            <h3 className="text-3xl font-bold mb-4">Meet the Founder</h3>
            <p className="mb-4 text-gray-700">
              Hashim Ali, the visionary behind HighClassJobs, connects professionals with high-quality opportunities.
              Our mission is to empower talent and help companies build world-class teams.
            </p>
            <p className="text-gray-600">
              With years of experience in tech and entrepreneurship, Hashim believes in creating a seamless job-seeking experience.
            </p>
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section id="jobs" className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h3 className="text-3xl font-bold mb-4 animate-fadeInUp">Available Jobs</h3>
          <p className="text-gray-600">Explore curated jobs from top-tier companies.</p>
        </div>
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map(job => (
            <div
              key={job.id}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 transform transition-all duration-500 animate-fadeInUp hover:scale-105"
            >
              <div>
                <h4 className="text-xl font-semibold mb-2">{job.title}</h4>
                <p className="text-gray-500 mb-2">{job.company} - {job.location}</p>
                <p className="text-gray-700 mb-4">{job.description}</p>
              </div>
              <div className="flex justify-between items-center mt-4">
                <span className="font-semibold text-indigo-600">{job.salary}</span>
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 hover:scale-105 transform transition-all duration-300">
                  Apply
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 px-6">
        <div className="max-w-3xl mx-auto text-center mb-12 animate-fadeInUp">
          <h3 className="text-3xl font-bold mb-4">Contact Us</h3>
          <p className="text-gray-600">Have questions? Reach out and we'll respond promptly.</p>
        </div>
        <form className="max-w-3xl mx-auto flex flex-col gap-4 animate-fadeIn">
          <input
            type="text"
            placeholder="Your Name"
            className="p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
          />
          <textarea
            placeholder="Your Message"
            className="p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
            rows={5}
          ></textarea>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 hover:scale-105 transform transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 bg-white border-t mt-12">
        © 2026 HighClassJobs. All rights reserved.
      </footer>

      {/* Tailwind Animation Styles */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 8s infinite;
        }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        @keyframes fadeIn { from {opacity: 0; transform: translateY(20px);} to {opacity:1; transform: translateY(0);} }
        .animate-fadeIn { animation: fadeIn 1s ease forwards; }
        .animate-fadeInUp { animation: fadeIn 1s ease forwards; }
        .animate-fadeInRight { animation: fadeIn 1s ease forwards; }
        @keyframes textGlow { 0%, 100% { text-shadow: 0 0 10px #ff0, 0 0 20px #f0f, 0 0 30px #0ff;} 50% { text-shadow: 0 0 20px #ff0, 0 0 30px #f0f, 0 0 40px #0ff; } }
        .animate-textGlow { animation: textGlow 3s infinite; }
      `}</style>
    </div>
  );
};

export default Page;
