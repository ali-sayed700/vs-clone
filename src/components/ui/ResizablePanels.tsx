import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
interface Iprops {
  defaultLayout?: number[] | undefined;
  LeftPanel: React.ReactNode;
  RightPanel: React.ReactNode;
}

const ResizablePanels = ({
  defaultLayout = [40, 7],
  LeftPanel,
  RightPanel,
}: Iprops) => {
  const onLayout = (sizes: number[]) => {
    document.cookie = `react-resizable-panels:layout=${JSON.stringify(
      sizes
    )}; max-age=31536000`;
  };
  return (
    <PanelGroup
      direction="horizontal"
      onLayout={onLayout}
      autoSaveId="conditional"
    >
      <Panel
        defaultSize={defaultLayout[0]}
        collapsible={true}
        collapsedSize={15}
        minSize={3}
      >
        {LeftPanel}
      </Panel>

      <PanelResizeHandle className="border-r-4 border-[#64646473]" />
      <Panel defaultSize={defaultLayout[1]}>{RightPanel}</Panel>
    </PanelGroup>
  );
};

export default ResizablePanels;
