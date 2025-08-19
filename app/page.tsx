"use client"

import type React from "react"

import Image from "next/image"
import { useState, useEffect } from "react"
import { RevealImageList } from "@/components/ui/reveal-images"
import { BlurIn } from "@/components/ui/blur-in"

export default function Portfolio() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null)
  const [hoveredNav, setHoveredNav] = useState<string | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    // Reset form
    setFormData({ name: "", email: "", message: "" })
  }

  const downloadResume = () => {
    // Create a dummy PDF download - in real app, this would be your actual resume
    const link = document.createElement("a")
    link.href = "/resume.pdf" // You would put your actual resume file here
    link.download = "Vinod_Resume.pdf"
    link.click()
  }

  const projects = [
    {
      title: "EV Charging Station Management App & Dashboard",
      year: "2024",
      images: [
        {
          src: "https://images.unsplash.com/photo-1593941707882-a5bac6861d75?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "EV Charging Dashboard",
        },
        {
          src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Electric Vehicle",
        },
      ],
    },
    {
      title: "Social Media Management Dashboard & Client App",
      year: "2025",
      images: [
        {
          src: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Social Media Dashboard",
        },
        {
          src: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Social Media Analytics",
        },
      ],
    },
    {
      title: "Pet Service App & Dashboard",
      year: "2024",
      images: [
        {
          src: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Pet Care App",
        },
        {
          src: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Pet Services",
        },
      ],
    },
    {
      title: "Job Search Service",
      year: "2021",
      images: [
        {
          src: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Job Search Platform",
        },
        {
          src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Professional Network",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-white text-black font-mono">
      <div className="max-w-7xl mx-auto px-8 py-16">
        {/* Header Section */}
        <div
          id="intro"
          className={`flex justify-between items-start mb-32 transition-all duration-1000 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Left Side - Title and Bio */}
          <div className="flex-1">
            <div className="mb-8">
              <BlurIn
                word="Welcome to"
                className="text-[96px] font-black leading-none tracking-tight text-left font-mono"
                duration={1.2}
              />
              <BlurIn
                word="Vinod"
                className="text-[96px] font-black leading-none tracking-tight text-left font-mono hover:scale-105 transition-transform duration-300 cursor-default"
                duration={1.5}
              />
            </div>

            <div className="flex items-start gap-8 mt-12">
              <div className="w-24 h-32 relative flex-shrink-0 group">
                <Image
                  src="/profile.png"
                  alt="Vinod"
                  fill
                  className="object-cover transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg"
                />
              </div>
              <div>
                <p className="text-lg leading-relaxed max-w-xs mt-2 animate-fade-in-up animation-delay-300">
                  Full-stack developer from India with more than 2 years of experience
                </p>
                <button
                  onClick={downloadResume}
                  className="mt-6 px-6 py-3 bg-black text-white text-sm uppercase tracking-wider hover:bg-gray-800 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  Download Resume
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Navigation */}
          <nav className="text-right animate-fade-in-up animation-delay-500">
            <div className="space-y-2 text-sm uppercase tracking-wider">
              {[
                { name: "Intro", id: "intro", num: "01" },
                { name: "Projects", id: "projects", num: "02" },
                { name: "Skills", id: "skills", num: "03" },
                { name: "Contact", id: "contact", num: "04" },
              ].map((item) => (
                <div
                  key={item.id}
                  className="cursor-pointer transition-all duration-300 hover:translate-x-2 hover:text-gray-600"
                  onClick={() => scrollToSection(item.id)}
                  onMouseEnter={() => setHoveredNav(item.id)}
                  onMouseLeave={() => setHoveredNav(null)}
                >
                  <span className={`transition-all duration-300 ${hoveredNav === item.id ? "font-bold" : ""}`}>
                    {item.name}
                  </span>
                  <sup className="text-xs ml-1">{item.num}</sup>
                </div>
              ))}
            </div>
          </nav>
        </div>

        {/* Projects Section */}
        <div
          id="projects"
          className={`mt-24 transition-all duration-1000 delay-700 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <BlurIn word="My Projects ↘" className="text-2xl font-normal mb-16 text-left font-mono" duration={1} />

          <div className="space-y-0">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative h-fit w-fit overflow-visible py-8 border-t border-black last:border-b"
              >
                <div className="flex justify-between items-center">
                  <h1 className="text-[72px] font-black text-black transition-all duration-500 group-hover:opacity-40 leading-none">
                    {project.title}
                  </h1>
                  <div className="text-2xl font-normal opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                    {project.year}
                  </div>
                </div>

                <div className="absolute right-8 -top-1 z-40 h-32 w-24">
                  <div className="relative duration-500 delay-100 shadow-none group-hover:shadow-2xl scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 group-hover:w-80 group-hover:h-60 w-24 h-32 overflow-hidden transition-all rounded-lg">
                    <img
                      alt={project.images[1].alt}
                      src={project.images[1].src || "/placeholder.svg"}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="absolute right-8 -top-1 z-40 h-32 w-24 translate-x-0 translate-y-0 rotate-0 transition-all delay-150 duration-500 group-hover:translate-x-12 group-hover:translate-y-12 group-hover:rotate-12">
                  <div className="relative duration-200 delay-100 shadow-none group-hover:shadow-2xl scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 group-hover:w-80 group-hover:h-60 w-24 h-32 overflow-hidden transition-all rounded-lg">
                    <img
                      alt={project.images[0].alt}
                      src={project.images[0].src || "/placeholder.svg"}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Section */}
        <div
          id="skills"
          className={`mt-32 transition-all duration-1000 delay-1000 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <BlurIn word="Skills & Expertise ↘" className="text-2xl font-normal mb-16 text-left font-mono" duration={1} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <RevealImageList />
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Technical Skills</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">Frontend</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>React.js & Next.js</li>
                      <li>TypeScript</li>
                      <li>Tailwind CSS</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Backend</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>Node.js & Express</li>
        
                      <li>PostgreSQL & MongoDB</li>
                      <li>REST & GraphQL APIs</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Mobile</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>React Native</li>
            
                      <li>Cross-platform</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Tools & Cloud</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>AWS & Vercel</li>
                      <li>Docker & Jenkins</li>
                      <li>Git & CI/CD</li>
                      <li>Firebase</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Specializations</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Full-stack web application development</li>
                  <li>• Mobile app development (iOS & Android)</li>
                  <li>• Dashboard and admin panel creation</li>
                  <li>• API design and integration</li>
                  <li>• Database design and optimization</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div
          id="contact"
          className={`mt-32 transition-all duration-1000 delay-1200 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <BlurIn word="Contact ↘" className="text-2xl font-normal mb-16 text-left font-mono" duration={1} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-lg mb-8">Get in touch for collaborations</p>
              <div className="space-y-4 text-gray-600">
                <div>
                  <strong>Email:</strong> vinod@example.com
                </div>
                <div>
                  <strong>Location:</strong> India
                </div>
                <div>
                  <strong>Available for:</strong> Freelance projects, Full-time opportunities
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:outline-none transition-colors duration-300"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:outline-none transition-colors duration-300"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 focus:border-black focus:outline-none transition-colors duration-300 resize-vertical"
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-black text-white text-sm uppercase tracking-wider hover:bg-gray-800 transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
