import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Database, BarChart3, Wrench } from "lucide-react"

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Languages & Databases",
      icon: <Code className="w-6 h-6" />,
      skills: ["Python", "SQL", "MySQL", "SQLite", "SQL Server"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Frameworks & Libraries",
      icon: <Database className="w-6 h-6" />,
      skills: ["NumPy", "Pandas", "Seaborn", "Matplotlib", "PyTorch", "Scikit-Learn", "NLTK", "CV2"],
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Analytics & Statistics",
      icon: <BarChart3 className="w-6 h-6" />,
      skills: ["Hypothesis Testing", "Regression", "KPI Tracking", "Exploratory Data Analysis", "Data Storytelling"],
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Development Tools",
      icon: <Wrench className="w-6 h-6" />,
      skills: ["Git", "VS Code", "Power BI", "Tableau", "Jupyter Notebook", "GitHub"],
      color: "from-orange-500 to-red-500",
    },
  ]

  const softSkills = ["Problem Solving", "Team Player", "Project Management", "Team Collaboration"]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">Technical Skills</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            A comprehensive toolkit spanning data science, machine learning, and software development, built through
            academic projects and hands-on experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {skillCategories.map((category, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 glass border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center text-white`}
                  >
                    {category.icon}
                  </div>
                  <span className="text-white">{category.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="hover:bg-gray-700/50 transition-colors cursor-default bg-gray-800/50 text-gray-300 border-gray-600"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Soft Skills */}
        <Card className="glass border-white/10">
          <CardHeader>
            <CardTitle className="text-center text-white">Soft Skills & Leadership</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3 justify-center">
              {softSkills.map((skill, index) => (
                <Badge
                  key={index}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 transition-all cursor-default"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Skill Proficiency Visualization */}
        <div className="mt-12 glass rounded-2xl shadow-2xl p-8 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Proficiency Overview</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { skill: "Python", level: 90 },
              { skill: "Data Analysis", level: 85 },
              { skill: "Machine Learning", level: 85 },
              { skill: "SQL", level: 85 },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#374151"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="2"
                      strokeDasharray={`${item.level}, 100`}
                      className="transition-all duration-1000 ease-out"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-semibold text-white">{item.level}%</span>
                  </div>
                </div>
                <p className="font-medium text-white">{item.skill}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
