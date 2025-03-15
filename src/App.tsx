import "@xyflow/react/dist/style.css";
import ApprovalFlow from "./components/approvalFlow";
import WorkflowEditor from "./components/workflowEditor";
import WorkflowSidebar from "./components/workflowSidebar";

export default function App() {
  return (
    <div className="w-screen h-screen">
      {/* <WorkflowSidebar /> */}
      <ApprovalFlow />
      {/* <WorkflowEditor /> */}
    </div>
  );
}
