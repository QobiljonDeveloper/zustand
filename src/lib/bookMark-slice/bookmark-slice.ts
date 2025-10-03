import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface IBookmark {
  value: any[];
}

const initialState: IBookmark = {
  value: JSON.parse(localStorage.getItem("bookmarks") || "[]") || [],
};

export const bookmarkSlice = createSlice({
  name: "bookmarks",
  initialState,
  reducers: {
    toggleSave: (state, action: PayloadAction<any>) => {
      const index = state.value.findIndex(
        (item) => item.id === action.payload.id
      );
      if (index < 0) {
        state.value.push(action.payload);
      } else {
        state.value.splice(index, 1);
      }
      localStorage.setItem("wishlist", JSON.stringify(state.value));
    },
  },
});

export const { toggleSave } = bookmarkSlice.actions;

export default bookmarkSlice.reducer;
