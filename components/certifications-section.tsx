import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase as Certificate, Calendar, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CertificationsSection() {
  const certifications = [
    {
      title: "Python for Data Analytics",
      issuer: "Deeplearning.AI",
      date: "August 2025",
      status: "Recent",
      description:
        "Comprehensive course covering Python programming for data analysis, including pandas, numpy, and data visualization techniques.",
      skills: ["Python", "Data Analysis", "Pandas", "NumPy"],
      link: "https://www.coursera.org/account/accomplishments/certificate/K7WI9CLFZNSC",
    },
    {
      title: "Basics of Python",
      issuer: "Infosys Springboard",
      date: "March 2025",
      status: "Completed",
      description: "Fundamental Python programming concepts, syntax, and basic programming principles.",
      skills: ["Python", "Programming Fundamentals"],
      link: "https://drive.google.com/file/d/14-kULz58jtBByxHqsNY9bAX3rYtKaeoc/view?usp=drive_link", // add actual certificate URL if available
    },
    {
      title: "Python Complete Course",
      issuer: "Horizon Tech",
      date: "February 2025",
      status: "Completed",
      description: "End-to-end Python programming course covering advanced concepts and practical applications.",
      skills: ["Python", "Advanced Programming", "Project Development"],
      link: "https://www.udemy.com/certificate/UC-438610d5-297a-4e2f-9fc5-9e6aa05de893/",
    },
    {
      title: "PwC Switzerland Power BI Job Simulation",
      issuer: "Forage",
      date: "November 2024",
      status: "Completed",
      description:
        "Real-world business intelligence simulation focusing on data visualization and dashboard creation using Power BI.",
      skills: ["Power BI", "Data Visualization", "Business Intelligence", "Dashboard Design"],
      link: "https://drive.google.com/file/d/1c5QCeV2-T3yx6KQtrI2-k-Ul9wiO-zks/view?usp=drive_link",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">Certifications</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            Continuous learning through industry-recognized certifications in data science, programming, and business
            intelligence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 glass border-white/10">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-colors border border-white/10">
                      <Certificate className="w-6 h-6 text-purple-400 group-hover:text-blue-400 transition-colors" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg font-bold text-white mb-1 text-balance">{cert.title}</CardTitle>
                      <p className="font-semibold text-gray-300 mb-2">{cert.issuer}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <Calendar className="w-4 h-4" />
                        {cert.date}
                      </div>
                    </div>
                  </div>
                  <Badge
                    className={`${
                      cert.status === "Recent"
                        ? "bg-gradient-to-r from-green-600 to-emerald-600"
                        : "bg-gradient-to-r from-blue-600 to-purple-600"
                    } text-white`}
                  >
                    {cert.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4 text-pretty">{cert.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {cert.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="text-xs bg-gray-800/50 text-gray-300 border-gray-600"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>

                {/* Show button only if link exists and isn’t "#" */}
                {cert.link && cert.link !== "#" && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700/50 hover:text-white"
                    asChild
                  >
                    <a href={cert.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Certificate
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certification Stats */}
        <div className="mt-16 glass rounded-2xl p-8 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Learning Journey</h3>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-400 mb-2">4+</div>
              <p className="text-gray-300">Certifications Earned</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400 mb-2">3</div>
              <p className="text-gray-300">Python Specializations</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-400 mb-2">1</div>
              <p className="text-gray-300">Industry Simulation</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-400 mb-2">2025</div>
              <p className="text-gray-300">Most Recent Year</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
