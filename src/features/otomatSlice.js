import { createSlice } from '@reduxjs/toolkit';

const otomatSlice = createSlice({
  name: 'otomat',
  initialState: {
    selectedMachine: null // { name, location, distance } veya null
  },
  reducers: {
    setSelectedMachine(state, action) {
      state.selectedMachine = action.payload;
    },
    clearSelectedMachine(state) {
      state.selectedMachine = null;
    }
  }
});

export const { setSelectedMachine, clearSelectedMachine } = otomatSlice.actions;
export default otomatSlice.reducer;
