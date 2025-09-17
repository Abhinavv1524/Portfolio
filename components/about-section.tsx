import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, TrendingUp, Users } from "lucide-react"

export function AboutSection() {
  const highlights = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Full-Stack Development",
      description: "Proficient in Python, SQL, and modern web technologies",
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Data Analytics",
      description: "Expert in data cleaning, visualization, and statistical analysis",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Machine Learning",
      description: "Experience with regression models, NLP, and computer vision",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Leadership",
      description: "Academic Advisory Committee member and project management experience",
    },
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">About Me</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            I'm a dedicated MCA student with a passion for data science and software development. My journey combines
            academic excellence with hands-on project experience, focusing on creating data-driven solutions that make a
            real impact.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((item, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 glass border-white/10 hover:border-purple-400/30"
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-colors border border-white/10">
                  <div className="text-purple-400 group-hover:text-blue-400 transition-colors">{item.icon}</div>
                </div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-300 text-pretty">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="glass rounded-2xl shadow-2xl p-8 lg:p-12 border border-white/10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">My Journey</h3>
              <div className="space-y-4 text-gray-300">
                <p className="text-pretty">
                  Currently pursuing my Master's in Computer Applications at Lovely Professional University with a CGPA
                  of 8.77, I've built a strong foundation in data science and software development.
                </p>
                <p className="text-pretty">
                  My academic journey has been marked by consistent excellence, securing merit positions in my BCA
                  program and actively participating in university committees. I believe in combining theoretical
                  knowledge with practical application.
                </p>
                <p className="text-pretty">
                  Through various projects ranging from machine learning models to full-stack applications, I've
                  developed expertise in Python, data visualization, and modern development frameworks. I'm passionate
                  about using technology to solve real-world problems.
                </p>
              </div>
            </div>
            <div className="glass-dark rounded-xl p-8 border border-white/10">
              <h4 className="font-semibold text-white mb-4">Quick Stats</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-300">Current CGPA</span>
                  <span className="font-semibold text-white">8.77/10</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Projects Completed</span>
                  <span className="font-semibold text-white">7+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Certifications</span>
                  <span className="font-semibold text-white">4+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Programming Languages</span>
                  <span className="font-semibold text-white">5+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
