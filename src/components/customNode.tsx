import { NodeProps, Position } from "@xyflow/react";
import { ButtonHandle } from "./button-handle";
import { Button } from "@/components/ui/button";

interface CustomNodeProps extends NodeProps {
  data: {
    label: string;
    onEdit: (nodeId: string) => void;
  };
}

const CustomNode: React.FC<CustomNodeProps> = ({ id, data }) => {
  return (
    <div className="bg-blue-500 text-white p-3 rounded-lg shadow-md relative">
      <p className="text-center">{data.label}</p>

      <ButtonHandle type="source" position={Position.Bottom} showButton>
        <Button size="sm" variant="secondary" onClick={() => data.onEdit(id)}>
          Edit
        </Button>
      </ButtonHandle>
    </div>
  );
};

export default CustomNode;
