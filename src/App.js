import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Redirect from "./pages/Redirect";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import RegistrationSuccessful from "./pages/RegistrationSuccessful";
import { Provider } from "react-redux";
import store from "./app/store";

function App() {

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Redirect />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "/dashboard/*",
      element: <Dashboard />,
    },
    {
      path: "/successful",
      element: <RegistrationSuccessful />,
    }
  ])
  
  return (
      <Provider store={store}>
          <RouterProvider router = {routes} />
      </Provider>
  );
}

export default App;
