import { createContext, useContext, useMemo, useState } from "react";

import App from "./App";
import { 
  CssBaseline,
  ThemeProvider,
  createTheme,
  Snackbar,
 } from "@mui/material";
import { deepPurple, grey } from "@mui/material/colors";

import AppDrawer from "./components/AppDrawer";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Template from "./Template";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Comments from "./pages/Comments";
import Likes from "./pages/Likes";

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

 const AppContext = createContext();

 export function useApp() {
   return useContext(AppContext);
 }

const router = createBrowserRouter([
  {
    path: "/",
    element: <Template />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/register",
        element: <Register />
      },
     {
        path: "/profile/:id",
        element: <Profile />
     },
     {
       path: "/comments/:id",
       element: <Comments />
     },
     {
      path: "/likes/:id",
      element: <Likes />
     }
    ]
  }
]);

  export const queryClient = new QueryClient();

 export default function ThemeApp() {

    const [showForm, setShowForm] = useState(false);
    const [mode, setMode] = useState("dark");

    const [showDrawer, setShowDrawer] = useState(false);
    const [globalMsg, setGlobalMsg ] = useState(null);
    const [ auth, setAuth ] = useState(null);

    const theme = useMemo(()=> {
       return createTheme({
        palette: { 
          mode,
          primary: deepPurple,
          banner: mode === "dark"? grey[800] : grey[200],
          text: {
            fade: grey[500],
          }
       },
       });
      },[mode]);
    

   return (
    <ThemeProvider theme={theme}>
      <AppContext.Provider 
      value={{ 
        showForm, setShowForm , mode, setMode,
        showDrawer, setShowDrawer, auth, setAuth, globalMsg, setGlobalMsg
        }}>

        {/* <App />
        <AppDrawer /> */}

        {/* <Snackbar anchorOrigin={{
          horizontal: "center",
          vertical:"bottom",
        }}
        open={Boolean(globalMsg)}
        autoHideDuration={3000}
        onClose={() => setGlobalMsg(null)}
        message={globalMsg} /> */}
        <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      </QueryClientProvider>
        <CssBaseline />
        </AppContext.Provider>
    </ThemeProvider>
   );
 }
