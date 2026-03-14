import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favoriterecipes: [], // Updated to handle favorite articles
};

const getRecipeKey = (recipe) => {
  if (recipe?.idFood) {
    return `idFood:${recipe.idFood}`;
  }

  if (recipe?.recipeId) {
    return `recipeId:${recipe.recipeId}`;
  }

  return `custom:${recipe?.title || ""}|${recipe?.image || ""}|${recipe?.description || ""}`;
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const recipe = action.payload;
      const recipeKey = getRecipeKey(recipe);
      const existingRecipeIndex = state.favoriterecipes.findIndex(
        (favoriteRecipe) => getRecipeKey(favoriteRecipe) === recipeKey
      );

      if (existingRecipeIndex >= 0) {
        state.favoriterecipes.splice(existingRecipeIndex, 1);
        return;
      }

      state.favoriterecipes.push(recipe);
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
