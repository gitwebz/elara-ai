import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Crown, Code, PenTool } from "lucide-react";

const teamMembers = [
  {
    name: "Ayesha",
    role: "Team Leader",
    icon: <Crown className="h-20 w-20 text-primary" />,
  },
  {
    name: "Kashaf",
    role: "Developer",
    icon: <Code className="h-20 w-20 text-primary" />,
  },
  {
    name: "Ifra",
    role: "UI/UX Designer",
    icon: <PenTool className="h-20 w-20 text-primary" />,
  },
]

export function Team() {
  return (
    <section id="team" className="w-full max-w-5xl mx-auto scroll-mt-20">
      <h2 className="text-4xl font-bold text-center mb-12">Meet the Team</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {teamMembers.map((member) => (
          <Card key={member.name} className="text-center shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="items-center justify-center h-[140px]">
              {member.icon}
            </CardHeader>
            <CardContent>
              <CardTitle className="text-2xl">{member.name}</CardTitle>
              <Badge 
                variant={member.role === 'Team Leader' ? 'default' : 'secondary'} 
                className="mt-2"
              >
                {member.role}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
