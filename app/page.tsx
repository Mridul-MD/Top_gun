"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sun, Moon, Play, Calendar, BookOpen, Globe, Brain, Headphones, Video, Star, Users } from "lucide-react"

const navigationItems = [
  { id: "news", label: "News" },
  { id: "career-path", label: "Career Path" },
  { id: "exams", label: "Exams" },
  { id: "opinion", label: "Opinion" },
  { id: "did-you-know", label: "Did you know" },
  { id: "podcast", label: "Podcast" },
  { id: "videos", label: "Videos" },
  { id: "book-review", label: "Book review" },
  { id: "study-abroad", label: "Study abroad" },
  { id: "brain-booster", label: "Brain Booster" },
]

export default function EdskExpressWebsite() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [activeSection, setActiveSection] = useState("news")
  const [isHeaderMinimized, setIsHeaderMinimized] = useState(false)
  const [chatbotPosition, setChatbotPosition] = useState({ x: 50, y: 50 })

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsHeaderMinimized(scrollY > 100)

      // Update active section based on scroll position
      const sections = navigationItems.map((item) => document.getElementById(item.id))
      const currentSection = sections.find((section) => {
        if (section) {
          const rect = section.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })

      if (currentSection) {
        setActiveSection(currentSection.id)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setChatbotPosition((prev) => ({
        x: prev.x + Math.sin(Date.now() / 2000) * 0.8,
        y: prev.y + Math.cos(Date.now() / 2000) * 0.5,
      }))
    }, 50)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDarkMode])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${isDarkMode ? "bg-slate-900 text-white" : "bg-white text-black"}`}
    >
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isHeaderMinimized ? "header-minimized" : ""
        } ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"} border-b-2`}
      >
        <div className="container mx-auto px-4">
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              isHeaderMinimized ? "py-2" : "py-3"
            }`}
          >
            <div className="flex items-center space-x-8">
              <div
                className={`flex items-center space-x-2 transition-transform duration-300 ${
                  isHeaderMinimized ? "scale-75" : "scale-100"
                }`}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center relative shadow-lg">
                  <span className="text-2xl">🎓</span>
                </div>
                <div>
                  <h1
                    className={`font-bold transition-all duration-300 ${
                      isHeaderMinimized ? "text-lg" : "text-2xl"
                    } ${isDarkMode ? "text-white" : "text-black"}`}
                  >
                    EdskExpress
                  </h1>
                  {!isHeaderMinimized && (
                    <p className={`text-xs ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                      STUDENT EDUCATION WEBSITE
                    </p>
                  )}
                </div>
              </div>

              <nav className="hidden md:flex items-center space-x-8">
                <a
                  href="#"
                  className={`font-medium hover:text-blue-600 transition-colors ${
                    isDarkMode ? "text-white" : "text-black"
                  }`}
                >
                  Home
                </a>
                <a
                  href="#"
                  className={`font-medium hover:text-blue-600 transition-colors ${
                    isDarkMode ? "text-white" : "text-black"
                  }`}
                >
                  Contact
                </a>
              </nav>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                  <span className="text-white text-sm font-bold">f</span>
                </div>
                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
                  <span className="text-white text-sm font-bold">X</span>
                </div>
                <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors cursor-pointer">
                  <span className="text-white text-sm font-bold">IG</span>
                </div>
                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
                  <span className="text-white text-sm font-bold">🎵</span>
                </div>
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors cursor-pointer">
                  <span className="text-black text-lg font-bold">👻</span>
                </div>
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors cursor-pointer">
                  <span className="text-white text-sm font-bold">▶</span>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`flex items-center space-x-2 ml-4 transition-all duration-300 ${
                  isDarkMode
                    ? "bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
                    : "bg-white border-gray-300 text-black hover:bg-gray-50"
                }`}
              >
                {isDarkMode ? <Sun className="h-4 w-4 text-yellow-400" /> : <Moon className="h-4 w-4 text-blue-600" />}
              </Button>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-300 ${isDarkMode ? "bg-slate-700" : "bg-blue-900"}`}>
          <div className="container mx-auto px-4">
            <nav className="flex items-center space-x-0">
              {navigationItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-all duration-300 ${
                    isHeaderMinimized ? "px-2 py-2 text-xs" : "px-4 py-3 text-sm"
                  } font-medium ${
                    activeSection === item.id || (index === 0 && activeSection === "news")
                      ? "bg-red-500 text-white"
                      : "text-white hover:bg-blue-800"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <div
        className="fixed z-40 transition-all duration-100 chatbot-float"
        style={{
          right: `${chatbotPosition.x}px`,
          bottom: `${chatbotPosition.y}px`,
        }}
      >
        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-blue-700 transition-colors border-2 border-white">
          <div className="text-white">
            <div className="flex flex-col items-center">
              <div className="flex space-x-1.5 mb-1">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
              </div>
              <div className="w-4 h-1 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      <main className="pt-32">
        <section id="news" className={`py-8 ${isDarkMode ? "bg-slate-800" : "bg-gray-50"}`}>
          <div className="container mx-auto px-4">
            <h2 className={`text-3xl font-bold mb-8 font-serif ${isDarkMode ? "text-white" : "text-black"}`}>
              Trending News
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div
                  className={`flex space-x-4 p-4 rounded-lg news-card ${isDarkMode ? "bg-slate-700 border-slate-600" : "bg-white"}`}
                >
                  <img
                    src="/pm-modi-eu-leaders-meeting.jpg"
                    alt="PM Modi meeting"
                    className="w-40 h-30 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className={`font-bold text-lg mb-2 font-serif ${isDarkMode ? "text-white" : "text-black"}`}>
                      PM Modi, EU leaders push for swift India-EU Trade deal,peace in Ukraine
                    </h3>
                    <p className={`text-sm mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                      Modi, Jaishankar reaffirm India's call for early end to conflict as Brussels eyes 2025 deadline
                      for FTA.
                    </p>
                    <Badge className="bg-red-500 hover:bg-red-600 text-white text-xs cursor-pointer">Read more</Badge>
                  </div>
                </div>

                <div
                  className={`flex space-x-4 p-4 rounded-lg news-card ${isDarkMode ? "bg-slate-700 border-slate-600" : "bg-white"}`}
                >
                  <img
                    src="/international-literacy-day.jpg"
                    alt="Literacy Day"
                    className="w-40 h-30 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className={`font-bold text-lg mb-2 font-serif ${isDarkMode ? "text-white" : "text-black"}`}>
                      From pages to possibilities: International Literacy Day 2025
                    </h3>
                    <p className={`text-sm mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                      International Literacy Day 2025 reflects on global progress, highlights gaps in access, and
                      emphasizes the power.
                    </p>
                    <Badge className="bg-red-500 hover:bg-red-600 text-white text-xs cursor-pointer">Read more</Badge>
                  </div>
                </div>

                <div
                  className={`flex space-x-4 p-4 rounded-lg news-card ${isDarkMode ? "bg-slate-700 border-slate-600" : "bg-white"}`}
                >
                  <img
                    src="/eu-india-trade-talks.jpg"
                    alt="EU India trade"
                    className="w-40 h-30 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className={`font-bold text-lg mb-2 font-serif ${isDarkMode ? "text-white" : "text-black"}`}>
                      EU trade and agriculture commissioners to be in Delhi this week for India-EU FTA talks
                    </h3>
                    <p className={`text-sm mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                      European Commissioners Maroš Šefčovič (Trade) and Christophe Hansen (Agriculture) will lead a
                      30-member delegation to negotiate
                    </p>
                    <Badge className="bg-red-500 hover:bg-red-600 text-white text-xs cursor-pointer">Read more</Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div
                  className={`flex space-x-4 p-4 rounded-lg news-card ${isDarkMode ? "bg-slate-700 border-slate-600" : "bg-white"}`}
                >
                  <img
                    src="/supreme-court-student-suicides.jpg"
                    alt="Supreme Court"
                    className="w-40 h-30 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className={`font-bold text-lg mb-2 font-serif ${isDarkMode ? "text-white" : "text-black"}`}>
                      SC task force appoints nodal officers to address student suicides
                    </h3>
                    <p className={`text-sm mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                      The apex court-appointed panel on student mental health expands its work with state-level nodal
                    </p>
                    <Badge className="bg-red-500 hover:bg-red-600 text-white text-xs cursor-pointer">Read more</Badge>
                  </div>
                </div>

                <div
                  className={`flex space-x-4 p-4 rounded-lg news-card ${isDarkMode ? "bg-slate-700 border-slate-600" : "bg-white"}`}
                >
                  <img src="/trump-sanctions-collapse.jpg" alt="Trump" className="w-40 h-30 object-cover rounded" />
                  <div className="flex-1">
                    <h3 className={`font-bold text-lg mb-2 font-serif ${isDarkMode ? "text-white" : "text-black"}`}>
                      Trump signals 'phase two' of sanctions to collapse
                    </h3>
                    <p className={`text-sm mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                      President Trump says joint US-EU sanctions and secondary tariffs on buyers of Russian oil could
                    </p>
                    <Badge className="bg-red-500 hover:bg-red-600 text-white text-xs cursor-pointer">Read more</Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <div
                    className={`flex space-x-4 p-4 rounded-lg news-card ${isDarkMode ? "bg-slate-700 border-slate-600" : "bg-white"}`}
                  >
                    <img src="/us-visa-policy-indians.jpg" alt="US Visa" className="w-30 h-20 object-cover rounded" />
                    <div className="flex-1">
                      <h4
                        className={`font-semibold text-sm mb-1 font-serif ${isDarkMode ? "text-white" : "text-black"}`}
                      >
                        US tightens walk-in visa policy: Indians must schedule
                      </h4>
                      <p className={`text-xs ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                        The US has ended third-country appointments and staggered Dropbox interview waivers, a move
                      </p>
                      <Badge className="bg-red-500 hover:bg-red-600 text-white text-xs cursor-pointer mt-1">
                        Read more
                      </Badge>
                    </div>
                  </div>

                  <div
                    className={`flex space-x-4 p-4 rounded-lg news-card ${isDarkMode ? "bg-slate-700 border-slate-600" : "bg-white"}`}
                  >
                    <img src="/us-visa-policy-indians.jpg" alt="US Visa" className="w-30 h-20 object-cover rounded" />
                    <div className="flex-1">
                      <h4
                        className={`font-semibold text-sm mb-1 font-serif ${isDarkMode ? "text-white" : "text-black"}`}
                      >
                        US tightens walk-in visa policy: Indians must schedule
                      </h4>
                      <p className={`text-xs ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                        The US has ended third-country appointments and staggered Dropbox interview waivers, a move
                      </p>
                      <Badge className="bg-red-500 hover:bg-red-600 text-white text-xs cursor-pointer mt-1">
                        Read more
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <Button
                    className={`bg-red-500 hover:bg-red-600 text-white px-6 py-2 ${isDarkMode ? "border-slate-600" : ""}`}
                  >
                    Read more →
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3">{/* Main content area */}</div>
              <div className="space-y-6">
                <div>
                  <h3 className={`font-bold text-lg mb-4 font-serif ${isDarkMode ? "text-white" : "text-black"}`}>
                    About
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a
                        href="#"
                        className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                      >
                        About us
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                      >
                        Careers
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                      >
                        Contact us
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                      >
                        Blog
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                      >
                        Investors
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className={`font-bold text-lg mb-4 font-serif ${isDarkMode ? "text-white" : "text-black"}`}>
                    Legal & Accessibility
                  </h3>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a
                        href="#"
                        className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                      >
                        Accessibility statement
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                      >
                        Privacy policy
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                      >
                        Sitemap
                      </a>
                    </li>
                    <li>
                      <a
                        href="#"
                        className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                      >
                        Terms
                      </a>
                    </li>
                  </ul>
                </div>

                <div className={`flex items-center space-x-2 text-sm ${isDarkMode ? "text-white" : "text-black"}`}>
                  <Globe className="h-4 w-4" />
                  <span className="font-medium">English</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="career-path" className="py-8">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <BookOpen className="mr-2 text-blue-600" />
              Career Path
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((item) => (
                <Card key={item} className="relative overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <img
                      src={`/educational-course-.jpg?height=200&width=400&query=educational course ${item}`}
                      alt={`Course ${item}`}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                      <div className="p-4 text-white">
                        <h3 className="font-semibold mb-1">Advanced Learning Path</h3>
                        <p className="text-sm opacity-90">Master key concepts with structured learning</p>
                        <Button size="sm" className="mt-2">
                          <Play className="h-3 w-3 mr-1" />
                          Start Learning
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="exams" className="py-8 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Calendar className="mr-2 text-blue-600" />
              Top Exams this month
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                {["JEE Main", "NEET", "CAT", "GATE", "UPSC", "SSC CGL"].map((exam) => (
                  <Card key={exam} className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{exam}</span>
                      <Badge variant="outline">Upcoming</Badge>
                    </div>
                  </Card>
                ))}
              </div>
              <div className="space-y-4">
                {["October 2025", "November 2025", "December 2025"].map((month) => (
                  <Card key={month} className="p-4 border-2 border-red-200 dark:border-red-800">
                    <div className="text-center">
                      <h3 className="font-semibold text-red-600">{month}</h3>
                      <p className="text-sm text-muted-foreground mt-1">Multiple exams scheduled</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="opinion" className="py-8">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Users className="mr-2 text-blue-600" />
              Opinion
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <Card key={item} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <img
                      src={`/opinion-article-.jpg?height=150&width=300&query=opinion article ${item}`}
                      alt={`Opinion ${item}`}
                      className="w-full h-32 object-cover rounded-md mb-4"
                    />
                    <h3 className="font-semibold mb-2">Expert Opinion on Education Trends</h3>
                    <p className="text-sm text-muted-foreground">
                      Industry experts share their insights on the future of education...
                    </p>
                    <div className="flex items-center mt-3">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span className="text-sm">4.8 rating</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="did-you-know" className="py-8 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Brain className="mr-2 text-blue-600" />
              Did you know?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <Card key={item} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <img
                      src={`/educational-fact-.jpg?height=150&width=300&query=educational fact ${item}`}
                      alt={`Fact ${item}`}
                      className="w-full h-32 object-cover rounded-md mb-4"
                    />
                    <h3 className="font-semibold mb-2">Fascinating Educational Facts</h3>
                    <p className="text-sm text-muted-foreground">
                      Discover amazing facts about learning and education...
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="podcast" className="py-8">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Headphones className="mr-2 text-blue-600" />
              Podcast
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <Card key={item} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <img
                      src={`/podcast-episode.png?height=150&width=300&query=podcast episode ${item}`}
                      alt={`Podcast ${item}`}
                      className="w-full h-32 object-cover rounded-md mb-4"
                    />
                    <h3 className="font-semibold mb-2">Education Insights Podcast</h3>
                    <p className="text-sm text-muted-foreground">Listen to expert discussions on education trends...</p>
                    <Button size="sm" className="mt-3">
                      <Play className="h-3 w-3 mr-1" />
                      Play Episode
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="videos" className="py-8 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Video className="mr-2 text-blue-600" />
              Videos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <Card key={item} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="relative">
                      <img
                        src={`/educational-video.png?height=150&width=300&query=educational video ${item}`}
                        alt={`Video ${item}`}
                        className="w-full h-32 object-cover rounded-md mb-4"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Button size="lg" className="rounded-full">
                          <Play className="h-6 w-6" />
                        </Button>
                      </div>
                    </div>
                    <h3 className="font-semibold mb-2">Educational Video Series</h3>
                    <p className="text-sm text-muted-foreground">Watch comprehensive video lessons...</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="book-review" className="py-8">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <BookOpen className="mr-2 text-blue-600" />
              Book Review
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <Card key={item} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <img
                      src={`/educational-book-.jpg?height=200&width=150&query=educational book ${item}`}
                      alt={`Book ${item}`}
                      className="w-full h-48 object-cover rounded-md mb-4"
                    />
                    <h3 className="font-semibold mb-2 text-sm">Essential Reading</h3>
                    <div className="flex items-center mb-2">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span className="text-sm">4.5/5</span>
                    </div>
                    <Button size="sm" variant="outline" className="w-full bg-transparent">
                      Read Review
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="study-abroad" className="py-8 bg-gray-50 dark:bg-gray-800">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Globe className="mr-2 text-blue-600" />
              Study Abroad
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <Card key={item} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <img
                      src={`/study-abroad-.jpg?height=150&width=300&query=study abroad ${item}`}
                      alt={`Study Abroad ${item}`}
                      className="w-full h-32 object-cover rounded-md mb-4"
                    />
                    <h3 className="font-semibold mb-2">International Education Opportunities</h3>
                    <p className="text-sm text-muted-foreground">
                      Explore global education programs and scholarships...
                    </p>
                    <Button size="sm" className="mt-3">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="brain-booster" className="py-8">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <Brain className="mr-2 text-blue-600" />
              Brain Booster
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((item) => (
                <Card
                  key={item}
                  className="hover:shadow-lg transition-shadow bg-gradient-to-br from-blue-500 to-purple-600 text-white"
                >
                  <CardContent className="p-6 text-center">
                    <Brain className="h-12 w-12 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Brain Training Game {item}</h3>
                    <p className="text-sm opacity-90 mb-4">Enhance your cognitive abilities with fun exercises</p>
                    <Button variant="secondary" size="sm">
                      Play Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <footer
          className={`py-8 border-t ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-gray-50 border-gray-200"}`}
        >
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-between items-start space-y-6 lg:space-y-0">
              {/* About Section */}
              <div className="w-full lg:w-auto">
                <h3 className={`font-bold text-lg mb-4 font-serif ${isDarkMode ? "text-white" : "text-black"}`}>
                  About
                </h3>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <a
                    href="#"
                    className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                  >
                    About us
                  </a>
                  <a
                    href="#"
                    className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                  >
                    Careers
                  </a>
                  <a
                    href="#"
                    className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                  >
                    Contact us
                  </a>
                  <a
                    href="#"
                    className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                  >
                    Blog
                  </a>
                  <a
                    href="#"
                    className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                  >
                    Investors
                  </a>
                </div>
              </div>

              {/* Legal & Accessibility Section */}
              <div className="w-full lg:w-auto">
                <h3 className={`font-bold text-lg mb-4 font-serif ${isDarkMode ? "text-white" : "text-black"}`}>
                  Legal & Accessibility
                </h3>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <a
                    href="#"
                    className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                  >
                    Accessibility statement
                  </a>
                  <a
                    href="#"
                    className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                  >
                    Privacy policy
                  </a>
                  <a
                    href="#"
                    className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                  >
                    Sitemap
                  </a>
                  <a
                    href="#"
                    className={`hover:text-blue-600 transition-colors ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                  >
                    Terms
                  </a>
                </div>
              </div>

              {/* Language Selector */}
              <div className="w-full lg:w-auto">
                <div className={`flex items-center space-x-2 text-sm ${isDarkMode ? "text-white" : "text-black"}`}>
                  <Globe className="h-4 w-4" />
                  <span className="font-medium">English</span>
                </div>
              </div>
            </div>
          </div>
        </footer>

        <footer className="bg-gray-900 text-white py-8">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">E</span>
                </div>
                <span className="text-xl font-bold">EdskExpress</span>
              </div>
              <p className="text-gray-400 mb-4">Get EdskExpress App</p>
              <div className="flex justify-center space-x-4">
                <Button variant="outline" className="text-black bg-white hover:bg-gray-100">
                  Download on App Store
                </Button>
                <Button variant="outline" className="text-black bg-white hover:bg-gray-100">
                  Get it on Google Play
                </Button>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
