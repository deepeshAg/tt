// src/app/page.tsx
'use client';

import dynamic from 'next/dynamic';
import Sidebar from '@/components/workflow/Sidebar';
import NodeEditor from '@/components/workflow/NodeEditor';
import ControlPanel from '@/components/workflow/ControlPanel';

const WorkflowCanvas = dynamic(
  () => import('@/components/workflow/WorkflowCanvas'),
  { ssr: false }
);

export default function Home() {
  return (
    <div className="flex flex-col h-screen">
      <ControlPanel />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex-1">
          <WorkflowCanvas />
        </div>
        <NodeEditor />
      </div>
    </div>
  );
}