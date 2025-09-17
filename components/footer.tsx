import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Download, Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black/90 backdrop-blur-sm text-white py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand & Description */}
          <div>
            <div className="text-3xl font-bold text-gradient mb-4">Abhinav Choudhary</div>
            <p className="text-gray-300 mb-6 text-pretty">
              Aspiring Data Analyst and Developer passionate about transforming data into actionable insights and
              building innovative solutions.
            </p>
            <div className="flex gap-4">
              <Button size="icon" variant="ghost" className="hover:bg-white/10 hover:text-blue-400 text-gray-300">
                <a href="https://linkedin.com/in/AbhinavChoudhary15" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5" />
                </a>
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-white/10 hover:text-gray-300 text-gray-300">
                <a href="https://github.com/Abhinavv1524" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-white/10 hover:text-blue-400 text-gray-300">
                <a href="mailto:choudharyabhinav818@gmail.com" target="_blank" rel="noopener noreferrer">
                  <Mail className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Quick Links</h3>
            <div className="space-y-3">
              {[
                { href: "#about", label: "About Me" },
                { href: "#projects", label: "Projects" },
                { href: "#skills", label: "Skills" },
                { href: "#education", label: "Education" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-gray-300 hover:text-purple-400 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact & Resume */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Get My Resume</h3>
            <p className="text-gray-300 mb-6 text-pretty">
              Download my complete resume to learn more about my experience, projects, and qualifications.
            </p>
            <Button
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0 shadow-lg"
              asChild
            >
              <a href="/AbhinavChoudharyCV.pdf" download>
                <Download className="w-4 h-4 mr-2" />
                 Download Resume
              </a>
            </Button>
            <div className="text-sm text-gray-400">
              <p>choudharyabhinav818@gmail.com</p>
              <p>+91-6283652527</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© {currentYear} Abhinav Choudhary. All rights reserved.</p>
            <p className="text-gray-400 text-sm flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-red-400" /> using Next.js & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
