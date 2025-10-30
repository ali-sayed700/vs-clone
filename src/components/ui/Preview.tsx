import { useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import FileSyntaxHighlighter from '../FileSyntaxHighlighter';
import OpenedFileBar from './openedFileBar';

const Preview = () => {
  const { clickedFile } = useSelector(({ tree }: RootState) => tree);
  return (
    <>
      <OpenedFileBar />
      <FileSyntaxHighlighter content={clickedFile.fileContent} />
    </>
  );
};

export default Preview;
