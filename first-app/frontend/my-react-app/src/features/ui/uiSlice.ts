import { createSlice } from "@reduxjs/toolkit";

interface UiState {
  isSidebarOpen: boolean;
  activeMenu: string;
}

const initialState: UiState = {
    isSidebarOpen: true,
    activeMenu: "dashboard"
}

const uiSlice = createSlice({
    name: "ui",
    initialState, 
    reducers: {
        toggleSidebar: (state) => {
            state.isSidebarOpen = !state.isSidebarOpen
        },

        closeSidebar: (state) => {
            state.isSidebarOpen = false
        },

        openSidebar: (state) => {
            state.isSidebarOpen = true
        },

        setActiveMenu: (state, action) => {
            state.activeMenu = action.payload
        }
    }
})

export const {
    toggleSidebar,
    closeSidebar,
    openSidebar,
    setActiveMenu
} = uiSlice.actions

export default uiSlice.reducer