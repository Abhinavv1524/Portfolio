import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Download, ArrowDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500/10 rounded-full blur-xl animate-float-slow"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-blue-500/10 rounded-full blur-xl animate-float-delayed"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-indigo-500/10 rounded-full blur-xl animate-float-reverse"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-slideInLeft">
            <div className="mb-6">
              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-4 text-balance animate-typewriter">
                Hi, I'm <span className="text-gradient animate-pulse-glow">Abhinav</span>
              </h1>
              <p
                className="text-xl lg:text-2xl text-gray-300 mb-6 text-pretty animate-fadeInUp"
                style={{ animationDelay: "0.2s" }}
              >
                Aspiring Data Analyst | MCA Student | Developer
              </p>
              <p
                className="text-lg text-gray-400 max-w-2xl text-pretty animate-fadeInUp"
                style={{ animationDelay: "0.4s" }}
              >
                Passionate about transforming data into actionable insights and building innovative solutions. Currently
                pursuing MCA with expertise in Python, Machine Learning, and Data Visualization.
              </p>
            </div>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8 animate-fadeInUp"
              style={{ animationDelay: "0.6s" }}
            >
              {/* ✅ Corrected Download Resume Button */}
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:rotate-1"
                asChild
              >
                <a href="/AbhinavChoudharyCV.pdf" download>
                  <Download className="w-5 h-5 mr-2" />
                  Download Resume
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 hover:border-white/50 hover:text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                asChild
              >
                <a href="#contact">
                  <Mail className="w-5 h-5 mr-2" />
                  Get In Touch
                </a>
              </Button>
            </div>

            <div
              className="flex gap-4 justify-center lg:justify-start animate-fadeInUp"
              style={{ animationDelay: "0.8s" }}
            >
              <Button
                size="icon"
                variant="ghost"
                className="bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-blue-600/30 hover:border-blue-400/60 hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-blue-500/25"
                asChild
              >
                <a href="https://linkedin.com/in/AbhinavChoudhary15" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5" />
                </a>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-gray-600/30 hover:border-gray-400/60 hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-gray-500/25"
                asChild
              >
                <a href="https://github.com/Abhinavv1524" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-orange-600/30 hover:border-orange-400/60 hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-orange-500/25"
                asChild
              >
                <a href="https://leetcode.com/u/Abhinav1525_dev/" target="_blank" rel="noopener noreferrer">
                  <span className="w-5 h-5 text-sm font-bold">LC</span>
                </a>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-green-600/30 hover:border-green-400/60 hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-green-500/25"
                asChild
              >
                <a href="https://www.hackerrank.com/profile/choudharyabhina2" target="_blank" rel="noopener noreferrer">
                  <span className="w-5 h-5 text-sm font-bold">HR</span>
                </a>
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-slate-600/30 hover:border-slate-400/60 hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-slate-500/25"
                asChild
              >
                <a href="https://x.com/Abhinav1525_dev" target="_blank" rel="noopener noreferrer">
                  <span className="w-5 h-5 text-sm font-bold">𝕏</span>
                </a>
              </Button>
            </div>
          </div>

          {/* Profile Image Section - Fixed */}
          <div className="flex justify-center lg:justify-end animate-slideInRight">
  <div className="relative z-30 w-80 h-80 lg:w-96 lg:h-96">
    {/* Profile Image */}
    <div className="w-full h-full rounded-full glass shadow-2xl animate-float hover:scale-105 transition-transform duration-500 overflow-hidden">
      <img 
        src="/Profile 2 cropped.png" 
        alt="Abhinav's Profile" 
        className="w-full h-full object-cover rounded-full"
      />
    </div>

    {/* Floating emojis */}
    <div className="absolute -top-6 -right-6 w-16 h-16 bg-yellow-400 border-2 border-white/30 rounded-full flex items-center justify-center shadow-lg animate-float z-20">
      <span className="text-2xl font-bold drop-shadow-sm">🐍</span>
    </div>
    <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-green-400 border-2 border-white/30 rounded-full flex items-center justify-center shadow-lg animate-float-delayed z-20">
      <span className="text-xl font-bold drop-shadow-sm">📊</span>
    </div>
    <div className="absolute top-1/2 -left-10 w-10 h-10 bg-blue-400 border-2 border-white/30 rounded-full flex items-center justify-center shadow-lg animate-float-reverse z-20">
      <span className="text-lg font-bold drop-shadow-sm">⚡</span>
    </div>
 
  </div>
</div>

        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-gentle">
          <ArrowDown className="w-6 h-6 text-gray-400 transition-colors duration-300 hover:text-purple-400" />
        </div>
      </div>
    </section>
  )
}