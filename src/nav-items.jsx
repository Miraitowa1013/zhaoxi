import { HomeIcon, BookOpenIcon, ClockIcon, MessageCircleIcon, FileTextIcon } from "lucide-react";
import Index from "./pages/Index.jsx";
import StudyPlan from "./pages/StudyPlan.jsx";
import StudyTimeManagement from "./pages/StudyTimeManagement.jsx";
import AIQA from "./pages/AIQA.jsx";
import NotesList from "./pages/NotesList.jsx";

/**
 * Central place for defining the navigation items. Used for navigation components and routing.
 */
export const navItems = [
  {
    title: "Home",
    to: "/",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Index />,
  },
  {
    title: "学习计划",
    to: "/study-plan",
    icon: <BookOpenIcon className="h-4 w-4" />,
    page: <StudyPlan />,
  },
  {
    title: "学习时间管理",
    to: "/study-time-management",
    icon: <ClockIcon className="h-4 w-4" />,
    page: <StudyTimeManagement />,
  },
  {
    title: "AI问答",
    to: "/ai-qa",
    icon: <MessageCircleIcon className="h-4 w-4" />,
    page: <AIQA />,
  },
  {
    title: "学习笔记",
    to: "/notes",
    icon: <FileTextIcon className="h-4 w-4" />,
    page: <NotesList />,
  },
];
