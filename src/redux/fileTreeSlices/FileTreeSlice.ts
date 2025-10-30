import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Ifile } from '../../interface';

interface IclickedFile {
  filename: string;
  fileContent: string | undefined;
  activeTabId: string | null;
}

interface IinitialState {
  openedFiles: Ifile[];
  clickedFile: IclickedFile;
  tabIdRemove: string | null;
}

const initialState: IinitialState = {
  openedFiles: [],
  clickedFile: {
    activeTabId: null,
    filename: '',
    fileContent: '',
  },
  tabIdRemove: null,
};

const fileTreeSlice = createSlice({
  name: 'fileTree',
  initialState,
  reducers: {
    setOpenedFile: (state, action: PayloadAction<Ifile[]>) => {
      state.openedFiles = action.payload;
    },
    setClickedFile: (state, action: PayloadAction<IclickedFile>) => {
      state.clickedFile = action.payload;
    },
    setTabIdRemove: (state, action: PayloadAction<string | null>) => {
      state.tabIdRemove = action.payload;
    },
  },
});

export const { setOpenedFile, setClickedFile, setTabIdRemove } =
  fileTreeSlice.actions;
export default fileTreeSlice.reducer;
