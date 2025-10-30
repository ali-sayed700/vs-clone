import { useEffect, useRef } from 'react';
import {
  setClickedFile,
  setOpenedFile,
} from '../../redux/fileTreeSlices/FileTreeSlice';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';

interface IProps {
  setShowMenu: (val: boolean) => void;
  positions: {
    x: number;
    y: number;
  };
}

const ContextMenu = ({ positions: { x, y }, setShowMenu }: IProps) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const { openedFiles, tabIdRemove } = useSelector(
    ({ tree }: RootState) => tree
  );
  const dispatch = useDispatch();

  const handleCloseTab = () => {
    const filtered = openedFiles.filter((file) => file.id !== tabIdRemove);

    dispatch(setOpenedFile(filtered));
    dispatch(
      setClickedFile({
        filename: '',
        fileContent: '',
        activeTabId: null,
      })
    );

    setShowMenu(false);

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
  const handleCloseAll = () => {
    dispatch(setOpenedFile([]));

    setShowMenu(false);
  };
  useEffect(() => {
    const handleClickedOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    window.addEventListener('click', handleClickedOutside);

    return () => {
      window.removeEventListener('click', handleClickedOutside);
    };
  }, [setShowMenu]);

  return (
    <div ref={menuRef}>
      <ul
        className="z-10 w-32 origin-top-right rounded-md bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none p-2"
        style={{
          position: 'absolute',
          left: x,
          top: y,
        }}
      >
        <li
          className="text-gray-400 block px-4 py-2 text-sm cursor-pointer hover:bg-gray-700 duration-300 rounded-sm"
          onClick={handleCloseTab}
        >
          close
        </li>
        <li
          className="text-gray-400 block px-4 py-2 text-sm cursor-pointer hover:bg-gray-700 duration-300 rounded-sm"
          onClick={handleCloseAll}
        >
          close All
        </li>
      </ul>
    </div>
  );
};

export default ContextMenu;
