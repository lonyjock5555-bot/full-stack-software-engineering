
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Lony Jock",
  location: "Kakuma, Kenya",
  goals: [
    "Learn Full Stack Software Engineering",
    "Become a skilled software developer",
    "Build useful web applications"
  ],
  githubUrl: "https://github.com/lonyjock5555-bot"
};

function introduce(member: CohortMember): string {
  return `Hello! My name is ${member.name}, and I am from ${member.location}. My goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
