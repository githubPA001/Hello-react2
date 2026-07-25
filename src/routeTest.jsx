import { Link, Outlet, createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";

function Layout() {
  return (
    <Box>
      <AppBar position="static">
        <Toolbar sx={{ gap: 1 }}>
          <Typography sx={{ flexGrow: 1 }}>Route Test</Typography>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/about">
            About
          </Button>
          <Button color="inherit" component={Link} to="/contact1">
            Contact
          </Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="sm" sx={{ mb: 8 }}>
        <Outlet />
      </Container>
    </Box>
  );
}

function Home() {
  return (
    <>
      <Typography variant="h4" gutterBottom>
        Home
      </Typography>
      <Typography color="text.secondary">
        Welcome to the sample router. Use the links above to switch pages.
      </Typography>
    </>
  );
}

function About() {
  return (
    <>
      <Typography variant="h4" gutterBottom>
        About
      </Typography>
      <Typography color="text.secondary">
        This page demonstrates nested routes with React Router and MUI layout.
      </Typography>
    </>
  );
}

function Contact() {
  return (
    <>
      <Typography variant="h4" gutterBottom>
        Contact
      </Typography>
      <Typography color="text.secondary">
        Reach out at hello@example.com — or add a form here later.
      </Typography>
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact1", element: <Contact /> },
    ],
  },
]);

export default function RouteTest() {
  return <RouterProvider router={router} />;
}
