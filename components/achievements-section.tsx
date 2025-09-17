import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Users, Award, Calendar } from "lucide-react"

export function AchievementsSection() {
  const achievements = [
    {
      title: "Academic Advisory Committee Member",
      organization: "University",
      date: "May 2025",
      type: "Leadership",
      description:
        "Selected as a Student Committee Member of the Academic Advisory Committee, representing student interests in academic policy decisions.",
      icon: <Users className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "College Merit Holder - 2nd Position",
      organization: "PCTE Group of Institutes",
      date: "August 2022",
      type: "Academic",
      description:
        "Secured 2nd position in the 3rd semester of the BCA program, demonstrating consistent academic excellence.",
      icon: <Trophy className="w-6 h-6" />,
      color: "from-yellow-500 to-orange-500",
    },
    {
      title: "College Merit Holder - 3rd Position",
      organization: "PCTE Group of Institutes",
      date: "January 2022",
      type: "Academic",
      description: "Secured 3rd position in the 2nd semester of the BCA program, maintaining high academic standards.",
      icon: <Award className="w-6 h-6" />,
      color: "from-purple-500 to-pink-500",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">Achievements</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            Recognition for academic excellence, leadership contributions, and consistent performance throughout my
            educational journey.
          </p>
        </div>

        <div className="space-y-8">
          {achievements.map((achievement, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 glass border-white/10">
              <CardHeader>
                <div className="flex items-start gap-6">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-r ${achievement.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}
                  >
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <CardTitle className="text-xl font-bold text-white mb-2 text-balance">
                          {achievement.title}
                        </CardTitle>
                        <p className="font-semibold text-gray-300 mb-2">{achievement.organization}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-400">
                          <Calendar className="w-4 h-4" />
                          {achievement.date}
                        </div>
                      </div>
                      <Badge
                        className={`${
                          achievement.type === "Leadership"
                            ? "bg-gradient-to-r from-blue-600 to-cyan-600"
                            : "bg-gradient-to-r from-yellow-600 to-orange-600"
                        } text-white`}
                      >
                        {achievement.type}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-pretty pl-20">{achievement.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievement Summary */}
        <div className="mt-16 glass rounded-2xl shadow-2xl p-8 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Recognition Summary</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-orange-400/30">
                <Trophy className="w-8 h-8 text-orange-400" />
              </div>
              <h4 className="font-semibold text-white mb-2">Academic Excellence</h4>
              <p className="text-sm text-gray-300">Multiple merit positions in BCA program</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-400/30">
                <Users className="w-8 h-8 text-blue-400" />
              </div>
              <h4 className="font-semibold text-white mb-2">Leadership Role</h4>
              <p className="text-sm text-gray-300">Active participation in university governance</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-400/30">
                <Award className="w-8 h-8 text-purple-400" />
              </div>
              <h4 className="font-semibold text-white mb-2">Consistent Performance</h4>
              <p className="text-sm text-gray-300">Maintaining high standards across semesters</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
