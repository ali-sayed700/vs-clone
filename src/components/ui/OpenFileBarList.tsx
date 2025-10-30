import { useDispatch, useSelector } from 'react-redux';
import type { Ifile } from '../../interface';
import CloseIcon from '../SVG/CloseIcon';
import RenderFileIcon from './RenderFileIcon';
import {
  setClickedFile,
  setOpenedFile,
  setTabIdRemove,
} from '../../redux/fileTreeSlices/FileTreeSlice';
import type { RootState } from '../../redux/store';

const OpenFileBarList = ({ file }: { file: Ifile }) => {
  const { openedFiles, clickedFile } = useSelector(
    (state: RootState) => state.tree
  );
  const dispatch = useDispatch();

  const handleClicked = () => {
    dispatch(
      setClickedFile({
        filename: file.name,
        fileContent: file.content,
        activeTabId: file.id,
      })
    );
  };
  const handleClose = (val: string) => {
    const filtered = openedFiles.filter((file) => file.id !== val);
    const lastTab = filtered[filtered.length - 1];

    if (!lastTab) {
      dispatch(setOpenedFile([]));
      dispatch(
        setClickedFile({
          filename: '',
          fileContent: '',
          activeTabId: null,
        })
      );
      return;
    }
    const { id, name, content } = filtered[filtered.length - 1];

    dispatch(setOpenedFile(filtered));
    dispatch(
      setClickedFile({
        filename: name,
        fileContent: content,
        activeTabId: id,
      })
    );
  };
  return (
    <div
      className={`flex items-center p-2 border-t ${
        file.id === clickedFile.activeTabId
          ? 'border-[#64646473]'
          : 'border-transparent'
      } `}
      onClick={handleClicked}
      onContextMenu={(e) => {
        e.preventDefault();
        dispatch(setTabIdRemove(file.id));
      }}
    >
      <RenderFileIcon fileName={file.name} />
      <span className="cursor-pointer  flex justify-center items-center w-fit mx-2 p-1  ">
        {file.name}
      </span>

      <span
        className="cursor-pointer hover:bg-[#64646473] duration-300 flex justify-center items-center w-fit mx-2 p-1 rounded-md"
        onClick={(e) => {
          e.stopPropagation();
          handleClose(file.id);
        }}
      >
        <CloseIcon />
      </span>
    </div>
  );
};

export default OpenFileBarList;
