import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react"

export function EducationSection() {
  const education = [
    {
      degree: "Masters of Computer Applications (MCA)",
      institution: "Lovely Professional University",
      location: "Punjab, India",
      duration: "August 2024 – Present",
      cgpa: "8.77",
      status: "Current",
      description:
        "Specializing in advanced computer applications with focus on data science and software development.",
    },
    {
      degree: "Bachelors of Computer Applications (BCA)",
      institution: "PCTE Group of Institutes",
      location: "Punjab, India",
      duration: "April 2021 - March 2024",
      cgpa: "8.61",
      status: "Completed",
      description: "Comprehensive study of computer applications, programming, and software development fundamentals.",
    },
    {
      degree: "Intermediate (12th Grade)",
      institution: "BCM Arya Model Sr. Sec. School",
      location: "Punjab, India",
      duration: "April 2020 - March 2021",
      percentage: "87.4%",
      status: "Completed",
      description: "Strong foundation in mathematics and science subjects.",
    },
  ]

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-black/90">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">Education</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            A strong academic foundation built through consistent excellence and a passion for learning in computer
            science and applications.
          </p>
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 glass border-white/10">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-colors border border-white/10">
                      <GraduationCap className="w-6 h-6 text-purple-400 group-hover:text-blue-400 transition-colors" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold text-white mb-2">{edu.degree}</CardTitle>
                      <div className="space-y-1">
                        <p className="font-semibold text-gray-300">{edu.institution}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {edu.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {edu.duration}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge
                      className={`mb-2 ${
                        edu.status === "Current"
                          ? "bg-gradient-to-r from-green-600 to-emerald-600"
                          : "bg-gradient-to-r from-blue-600 to-purple-600"
                      } text-white`}
                    >
                      {edu.status}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-gray-300">
                      <Award className="w-4 h-4" />
                      {edu.cgpa ? `CGPA: ${edu.cgpa}` : `${edu.percentage}`}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-pretty">{edu.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Academic Achievements Summary */}
        <div className="mt-16 glass rounded-2xl shadow-2xl p-8 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Academic Excellence</h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-400/30">
                <span className="text-2xl font-bold text-purple-400">8.77</span>
              </div>
              <h4 className="font-semibold text-white mb-2">Current MCA CGPA</h4>
              <p className="text-sm text-gray-300">Maintaining excellence in advanced computer applications</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-400/30">
                <span className="text-2xl font-bold text-green-400">8.61</span>
              </div>
              <h4 className="font-semibold text-white mb-2">BCA CGPA</h4>
              <p className="text-sm text-gray-300">Strong foundation in computer applications</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-orange-400/30">
                <span className="text-2xl font-bold text-orange-400">87%</span>
              </div>
              <h4 className="font-semibold text-white mb-2">12th Grade</h4>
              <p className="text-sm text-gray-300">Excellent performance in science stream</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
