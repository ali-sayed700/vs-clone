import { extensionIconPaths } from '../../constant';
import FolderIcon from '../SVG/Folder';
import IconImg from './IconImg';

const RenderFileIcon = ({
  fileName,
  isOpen,
  isFolder,
}: {
  fileName: string;
  isOpen?: boolean;
  isFolder?: boolean;
}) => {
  const extention = fileName.split('.').pop();

  if (
    extention &&
    Object.prototype.hasOwnProperty.call(extensionIconPaths, extention)
  ) {
    const iconPath = isFolder
      ? isOpen
        ? `${extensionIconPaths[extention]}-open.svg`
        : `${extensionIconPaths[extention]}.svg`
      : `${extensionIconPaths[extention]}.svg`;
    return <IconImg image={iconPath} />;
  }

  // if (extention === "tsx") return <IconImg image="/icons/react_ts.svg" />
  // if (extention === "jsx") return <IconImg image="/icons/react.svg" />
  // if (extention === "js") return <IconImg image="/icons/javascript.svg" />
  // if (extention === "html") return <IconImg image="/icons/html.svg" />

  // //   folders

  // if (extention === "node_modules" && isFolder)
  //   return isOpen ? (
  //     <IconImg image="/icons/folder-node-open.svg" />
  //   ) : (
  //     <IconImg image="/icons/folder-node.svg" />
  //   )

  // if (extention === "public" && isFolder)
  //   return isOpen ? (
  //     <IconImg image="/icons/folder-public-open.svg" />
  //   ) : (
  //     <IconImg image="/icons/folder-public.svg" />
  //   )

  // if (extention === "src" && isFolder)
  //   return isOpen ? (
  //     <IconImg image="/icons/folder-src-open.svg" />
  //   ) : (
  //     <IconImg image="/icons/folder-src.svg" />
  //   )

  // if (extention === "components" && isFolder)
  //   return isOpen ? (
  //     <IconImg image="/icons/folder-components-open.svg" />
  //   ) : (
  //     <IconImg image="/icons/folder-components.svg" />
  //   )

  if (isFolder && isOpen)
    return <IconImg image="/icons/folder-default-open.svg" />;

  if (isFolder && !isOpen) return <IconImg image="/icons/folder-default.svg" />;
  return <FolderIcon />;
};

export default RenderFileIcon;
