import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Calendar } from "lucide-react"

export function ProjectsSection() {
  const projects = [
    {
      title: "Study Lounge",
      date: "July 2025",
      description:
        "Developed a collaborative learning platform with user authentication, post sharing, and discussion forums. Designed relational database models for managing users, posts, comments, and study resources.",
      tech: ["Python", "Database Design", "User Authentication", "Web Development"],
      link: "https://studylounge.onrender.com",
      github: "https://github.com/Abhinavv1524/StudyLounge",
      featured: true,
    },
    {
      title: "House Prices - Advanced Regression",
      date: "May 2025",
      description:
        "Developed a machine learning model using linear, Ridge, and Lasso regression to predict house prices with high accuracy. Performed data cleaning, feature engineering, and hyperparameter tuning.",
      tech: ["Python", "Pandas", "Scikit Learn", "Matplotlib", "Seaborn", "Jupyter Notebook"],
      link: "#",
      github: "https://github.com/Abhinavv1524/Advance-house-prediction",
      featured: false,
    },
    {
      title: "Penguin: Virtual Voice Assistant",
      date: "October 2024",
      description:
        "Developed a Virtual Voice Assistant with advanced automation and Machine Learning features. Integrated assistive technologies, boosting efficiency by 10%.",
      tech: ["Python", "Machine Learning", "TensorFlow", "API", "CV2"],
      link: "#",
      github: "https://github.com/Abhinavv1524/Penguin-The-Virtual-Voice-Assistant",
      featured: true,
    },
    {
      title: "Mobile Sales Dashboard",
      date: "September 2024",
      description:
        "Created an interactive Power BI dashboard to analyze mobile sales data. Delivered insights through dynamic visualizations and compared regional sales patterns.",
      tech: ["Power BI", "DAX", "Data Visualization", "Data Cleaning", "Dashboard"],
      link: "https://app.powerbi.com/view?r=eyJrIjoiMmM3NzM3NTYtNGYzYy00NjQ3LTkzNGUtYzhlZGRlY2I4ZjQ4IiwidCI6ImUxNGU3M2ViLTUyNTEtNDM4OC04ZDY3LThmOWYyZTJkNWE0NiIsImMiOjEwfQ%3D%3D&pageName=5e82af483ae3c7191b38",
      github: "https://github.com/Abhinavv1524/Mobile-Sales-Dashboard",
      featured: false,
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/90">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">Featured Projects</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            A showcase of my technical skills through real-world projects spanning data science, machine learning, and
            full-stack development.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`group hover:shadow-xl transition-all duration-300 glass border-white/10 ${
                project.featured ? "ring-2 ring-purple-400/30" : ""
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                      {project.title}
                    </CardTitle>
                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-400">
                      <Calendar className="w-4 h-4" />
                      {project.date}
                    </div>
                  </div>
                  {project.featured && (
                    <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">Featured</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-6 text-pretty">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="secondary"
                      className="text-xs bg-gray-800/50 text-gray-300 border-gray-600"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3">
                  {/* Show Live Demo button only if link is not "#" */}
                  {project.link !== "#" && (
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                      asChild
                    >
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                  )}

                  {/* Show GitHub button only if github is not "#" */}
                  {project.github !== "#" && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700/50 hover:text-white"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700/50 hover:text-white"
            asChild
          >
            <a href="https://github.com/Abhinavv1524" target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5 mr-2" />
              View All Projects on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
