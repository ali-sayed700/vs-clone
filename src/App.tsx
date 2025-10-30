import RecursiveComponent from './components/ui/RecursiveCom';
import { fileTree } from './db/FileTree';
import ResizablePanels from './components/ui/ResizablePanels';
import Preview from './components/ui/Preview';
import { useSelector } from 'react-redux';
import type { RootState } from './redux/store';
import WelcomeTab from './components/ui/Welcome';

function App() {
  const { openedFiles } = useSelector((state: RootState) => state.tree);

  return (
    <div className="m-3">
      <div className="flex h-screen">
        <ResizablePanels
          LeftPanel={
            <div className="w-64 ">
              <RecursiveComponent fileTree={fileTree} />
            </div>
          }
          RightPanel={openedFiles.length ? <Preview /> : <WelcomeTab />}
        />
      </div>
    </div>
  );
}

export default App;
