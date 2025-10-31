export type TaskStatus = "Backlog" | "In Progress" | "Review" | "Completed";
export type Priority = "Low" | "Medium" | "High" | "Urgent";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  tags: string[];
  priority: Priority;
  dueDate: string;
  assignedTo: string;
  points: number;
  favorite?: boolean;
  comments: Array<{
    id: string;
    author: string;
    message: string;
    createdAt: string;
  }>;
}

export interface Workspace {
  id: string;
  name: string;
  emoji: string;
  description: string;
  members: string[];
}

export interface DocumentPage {
  id: string;
  title: string;
  emoji: string;
  lastEdited: string;
  excerpt: string;
  content: string;
}

export const mockWorkspaces: Workspace[] = [
  {
    id: "aurora-core",
    name: "Aurora Launch",
    emoji: "🚀",
    description: "Cross-team command center for the Aurora productivity suite.",
    members: ["Linh", "Tùng", "Minh", "An", "Lan"]
  },
  {
    id: "design-systems",
    name: "Design Systems",
    emoji: "🎨",
    description: "Design language tokens, components, and creative workshops.",
    members: ["Mai", "Huy", "Quân"]
  }
];

export const mockTasks: Task[] = [
  {
    id: "t-1",
    title: "Map user journey for workspace onboarding",
    description:
      "Synthesize product analytics and craft a guided onboarding narrative with progress tracking modules.",
    status: "In Progress",
    tags: ["UX", "Discovery"],
    priority: "High",
    dueDate: "2024-04-18",
    assignedTo: "Linh",
    points: 5,
    favorite: true,
    comments: [
      {
        id: "c-1",
        author: "Minh",
        message: "Consider a quick tour overlay for first login.",
        createdAt: "2024-04-10T09:30:00"
      }
    ]
  },
  {
    id: "t-2",
    title: "Build Kanban automation rules",
    description:
      "Set up smart automation for status transitions and dependencies between roadmap items.",
    status: "Review",
    tags: ["Automation", "Backend"],
    priority: "Medium",
    dueDate: "2024-04-22",
    assignedTo: "Tùng",
    points: 3,
    comments: []
  },
  {
    id: "t-3",
    title: "Prototype command palette",
    description:
      "Implement fuzzy search with actionable shortcuts and quick actions inspired by Spotlight.",
    status: "Backlog",
    tags: ["Frontend", "Accessibility"],
    priority: "High",
    dueDate: "2024-05-02",
    assignedTo: "An",
    points: 8,
    comments: []
  },
  {
    id: "t-4",
    title: "Animate 3D dashboard hero",
    description:
      "Create subtle parallax and floating card animations for the home dashboard hero state.",
    status: "Completed",
    tags: ["Motion", "Visual"],
    priority: "Low",
    dueDate: "2024-04-08",
    assignedTo: "Lan",
    points: 2,
    comments: []
  }
];

export const mockDocuments: DocumentPage[] = [
  {
    id: "doc-1",
    title: "Aurora North Star",
    emoji: "✨",
    lastEdited: "2024-04-12",
    excerpt: "Shared objectives for aligning teams on a singular guiding narrative.",
    content:
      "# Vision\nAurora empowers makers with a serene canvas that amplifies focus, collaboration, and delight.\n\n## Strategic Pillars\n- Fluid workspaces that grow with your rituals\n- Intelligent co-pilots that surface context before you ask\n- Playful micro-interactions that energize deep work"
  },
  {
    id: "doc-2",
    title: "Weekly Sync Notes",
    emoji: "🗒️",
    lastEdited: "2024-04-15",
    excerpt: "Highlights from product, design, and growth teams.",
    content:
      "## Agenda\n1. Launch readiness checklist\n2. Design QA and polish\n3. Growth experiments\n\n### Next Steps\n- Finalize onboarding flow demo\n- Schedule design review with leadership\n- Instrument funnel analytics"
  }
];
