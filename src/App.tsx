import { createBrowserRouter, Link, Outlet } from 'react-router';
import { RouterProvider } from "react-router/dom";
import Home from './pages/Home';
import About from './pages/About';
import Layout from './pages/Layout';
import TodoById from './pages/TodoById';
import Todos from './pages/Todos';
import Login from './pages/Login';
import Auth from './pages/Auth';

const App = () => {

    const router = createBrowserRouter([
        {
           path:"/",
           element:<Layout/>,
           children:[
            {
                index:true,
                element: <Home/>  ,
           },
              {
                  path: "/about",
                  element:<Auth>

                    <About/>
                  </Auth>
                    ,
                },
                {
                  path: "/login",
                  element: <Login/>,
                },
                {
                    path:"todos",
                    element:
                    <Auth>

                    <Todos/>
                    </Auth>
                },
                {
                    path:"todos/:id",
                    element:
                    <Auth>
                      
                    <TodoById/>
                    </Auth>
                },

           ]

        },
        {
            path:"*",
            element:<div>NOT FOUND</div>
        }
      
      ]);


  return (
   <RouterProvider router={router}/>
  )
}

export default App