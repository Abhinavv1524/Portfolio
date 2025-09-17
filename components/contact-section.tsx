"use client"

import type React from "react"
import { useState } from "react"
import emailjs from "emailjs-com"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, Linkedin, Github, MapPin, Send } from "lucide-react"

// ⚡ Replace these with your EmailJS values
const SERVICE_ID = "service_juqd7ym"     // your Service ID
const TEMPLATE_ID = "template_xffzakp"   // your Template ID
const PUBLIC_KEY = "JGgurtOwN473527ES"    // your Public Key from EmailJS

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY)
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text)
          alert("Message sent successfully!")
          setFormData({ name: "", email: "", message: "" }) // clear form
          setLoading(false)
        },
        (err) => {
          console.error("FAILED...", err)
          alert("Failed to send message. Please try again later.")
          setLoading(false)
        }
      )
  }

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "choudharyabhinav818@gmail.com",
      href: "mailto:choudharyabhinav818@gmail.com",
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+91-6283652527",
      href: "tel:+916283652527",
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      value: "linkedin.com/in/AbhinavChoudhary15",
      href: "https://linkedin.com/in/AbhinavChoudhary15",
    },
    {
      icon: <Github className="w-5 h-5" />,
      label: "GitHub",
      value: "github.com/Abhinavv1524",
      href: "https://github.com/Abhinavv1524",
    },
    {
      icon: <span className="w-5 h-5 text-sm font-bold">LC</span>,
      label: "LeetCode",
      value: "Abhinav1525_dev",
      href: "https://leetcode.com/u/Abhinav1525_dev/",
    },
    {
      icon: <span className="w-5 h-5 text-sm font-bold">HR</span>,
      label: "HackerRank",
      value: "choudharyabhina2",
      href: "https://www.hackerrank.com/profile/choudharyabhina2",
    },
    {
      icon: <span className="w-5 h-5 text-sm font-bold">𝕏</span>,
      label: "X (Twitter)",
      value: "@Abhinav1525_dev",
      href: "https://x.com/Abhinav1525_dev",
    },
  ]

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            I'm always open to discussing new opportunities, collaborations, or
            just having a conversation about data science and technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="animate-slideInLeft">
            <Card className="glass border-white/10 mb-8 hover:scale-105 transition-transform duration-300">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-white">
                  Let's Connect
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-6 text-pretty">
                  Whether you're looking for a data analyst, have a project in
                  mind, or want to discuss opportunities in data science and
                  development, I'd love to hear from you.
                </p>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/15 hover:border-white/30 transition-all duration-300 group hover:scale-105 animate-fadeInUp shadow-lg hover:shadow-xl"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500/30 to-blue-500/30 rounded-lg flex items-center justify-center group-hover:from-purple-500/50 group-hover:to-blue-500/50 transition-all duration-300 border border-white/20 group-hover:scale-110 group-hover:rotate-6">
                        <div className="text-purple-300 group-hover:text-blue-300 transition-colors">
                          {info.icon}
                        </div>
                      </div>
                      <div>
                        <p className="font-medium text-white group-hover:text-purple-200 transition-colors">
                          {info.label}
                        </p>
                        <p className="text-sm text-gray-300 group-hover:text-gray-200 transition-colors">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Location */}
            <Card
              className="glass border-white/10 hover:scale-105 transition-transform duration-300 animate-fadeInUp"
              style={{ animationDelay: "0.7s" }}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg flex items-center justify-center border border-green-400/30 animate-pulse-subtle">
                    <MapPin className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Location</p>
                    <p className="text-gray-300">Punjab, India</p>
                    <p className="text-sm text-gray-400">
                      Open to remote opportunities
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="glass border-white/10 hover:scale-105 transition-transform duration-300 animate-slideInRight">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white">
                Send a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Your Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-400 focus:ring-purple-400"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-400 focus:ring-purple-400"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell me about your project or opportunity..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 focus:border-purple-400 focus:ring-purple-400"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                >
                  <Send className="w-5 h-5 mr-2" />
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
