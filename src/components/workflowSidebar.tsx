import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { MoveIcon, UserIcon, BriefcaseIcon } from "lucide-react";

const WorkflowSidebar = () => {
  const nodes = [
    { id: "initial", label: "Initial Node", icon: MoveIcon },
    { id: "manager", label: "Manager Node", icon: UserIcon },
    { id: "direksi", label: "Direksi Node", icon: BriefcaseIcon },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarMenu>
            {nodes.map((node) => (
              <SidebarMenuItem key={node.id}>
                <SidebarMenuButton
                  draggable
                  onDragStart={(e) =>
                    e.dataTransfer.setData("nodeType", node.id)
                  }
                >
                  <node.icon className="w-4 h-4 mr-2" />
                  {node.label}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
};

export default WorkflowSidebar;
