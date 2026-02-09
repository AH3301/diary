import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Login from "./Component/Login";
import Diary from "./Component/Diary";
import WriteDiary from "./Component/Write";
import Calendar from "./Component/Calender";

import Achieve from "./MainComponent/Achieve";
import FolderNew from "./MainComponent/FolderNew";
import Trash from "./MainComponent/Trash";
import LoadingPage from "./MainComponent/LoadingPage";

import { AuthProvider } from "./auth/AuthContext";
import RequireAuth from "./auth/RequireAuth";

import "bootstrap-icons/font/bootstrap-icons.css";
import "./App.css";

/* ---------------- ANIMATED ROUTES ---------------- */
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        
        {/* PUBLIC */}
        <Route path="/" element={<LoadingPage />} />
        <Route path="/login" element={<Login />} />

        {/* PROTECTED */}
        <Route
          path="/diary"
          element={
            <RequireAuth>
              <Diary />
            </RequireAuth>
          }
        />

        <Route
          path="/write_diary"
          element={
            <RequireAuth>
              <WriteDiary />
            </RequireAuth>
          }
        />

        <Route
          path="/calender"
          element={
            <RequireAuth>
              <Calendar />
            </RequireAuth>
          }
        />

        <Route
          path="/achieve"
          element={
            <RequireAuth>
              <Achieve />
            </RequireAuth>
          }
        />

        <Route
          path="/folder"
          element={
            <RequireAuth>
              <FolderNew />
            </RequireAuth>
          }
        />

        <Route
          path="/trash"
          element={
            <RequireAuth>
              <Trash />
            </RequireAuth>
          }
        />

      </Routes>
    </AnimatePresence>
  );
}

/* ---------------- APP ROOT ---------------- */
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
