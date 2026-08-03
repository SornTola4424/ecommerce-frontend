import { createSlice } from '@reduxjs/toolkit'

const loadWishlistFromStorage = () => {
  const saved = localStorage.getItem('wishlist')
  return saved ? JSON.parse(saved) : { items: [] }
}

const saveWishlistToStorage = (state) => {
  localStorage.setItem('wishlist', JSON.stringify({ items: state.items }))
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: loadWishlistFromStorage(),
  reducers: {
    addToWishlist: (state, action) => {
      if (!state.items.some((item) => item.id === action.payload.id)) {
        state.items.push(action.payload)
        saveWishlistToStorage(state)
      }
    },
    removeFromWishlist: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
      saveWishlistToStorage(state)
    },
    toggleWishlist: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload.id)
      if (existing) {
        state.items = state.items.filter((item) => item.id !== action.payload.id)
      } else {
        state.items.push(action.payload)
      }
      saveWishlistToStorage(state)
    }
  }
})

export const { addToWishlist, removeFromWishlist, toggleWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
