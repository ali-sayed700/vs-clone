import { useState } from 'react';
import type { Ifile } from '../../interface';
import RightArrowIcon from '../SVG/RightArrow';
import BottomArrowIcon from '../SVG/BottomArrow';
import RenderFileIcon from './RenderFileIcon';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import {
  setClickedFile,
  setOpenedFile,
} from '../../redux/fileTreeSlices/FileTreeSlice';
import { FileExists } from '../../utils';

interface Iprops {
  fileTree: Ifile;
}

const RecursiveComponent = ({ fileTree }: Iprops) => {
  const { id, name, isFolder, children } = fileTree;

  const { openedFiles } = useSelector((state: RootState) => state.tree);
  console.log('fileTree ..... ', fileTree);
  console.log('openedFiles ..... ', openedFiles);
  const dispatch = useDispatch();

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const exit = FileExists(openedFiles, id);
  const onFileClicked = () => {
    dispatch(
      setClickedFile({
        filename: fileTree.name,
        fileContent: fileTree.content,
        activeTabId: fileTree.id,
      })
    );
    if (exit) {
      return;
    }
    dispatch(setOpenedFile([...openedFiles, fileTree]));
  };
  return (
    <div className="mb-2 ml-2 cursor-pointer">
      <div className="flex items-center mb-1">
        {isFolder ? (
          <div
            className="flex items-center "
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <BottomArrowIcon /> : <RightArrowIcon />}
            {/* <FolderIcon /> */}
            <RenderFileIcon
              fileName={name}
              isOpen={isOpen}
              isFolder={isFolder}
            />
            <span className="ml-2">{name}</span>
          </div>
        ) : (
          <div className="flex items-center ml-4" onClick={onFileClicked}>
            {/* <FileIcon /> */}
            <RenderFileIcon fileName={name} />

            <span className="ml-2">{name}</span>
          </div>
        )}
      </div>

      {isOpen &&
        children &&
        children.map((child) => {
          return <RecursiveComponent key={child.id} fileTree={child} />;
        })}
    </div>
  );
};

export default RecursiveComponent;
