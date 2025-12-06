import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet, Navigate } from 'react-router-dom';

import Navbar from './Components/Navbar';
import HomePage from './Components/HomePage';
import LoginModal from './modal/LoginModal';
import UserRegistration from './modal/UserRegistration';
import UserHome from './User/UserHome';
import TrainerHome from './Trainer/TrainerHome';
import TrainerMessage from './Trainer/TrainerMessage';
import UserMessage from './User/UserMessage';
import UserDashboard from './User/UserDashboard';
import UserWorkouts from './User/UserWorkouts';
import BookTrainer from './User/BookTrainer';
import Subscription from './User/Subscription';

// Layout for public pages (with Navbar)
function LoginLayout() {
  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  );
}

// Layout for dashboard pages (no Navbar)
function DashboardLayout() {
  return <Outlet />;
}

// Define routes
const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "login", element: <LoginModal /> },
      { path: "register", element: <UserRegistration /> },
    ],
  },
  {
    path: "userhome",
    element: <UserHome />,
    children:[
      {path:"UserDashboard",element:<UserDashboard/>},
     {path:"workouts",element:<UserWorkouts/>},
     {path:"book-trainer",element:<BookTrainer/>},
     {path:"/userhome/subscription",element:<Subscription/>}

      
    ]
  },
  {path:"usermessage", element:<UserMessage/>},
  {
    path: "trainerhome",
    element: <TrainerHome />,   
    children: [
      { index: true, element: <h1>Trainer Dashboard</h1> }, // default page
      { path: "trainermessage", element: <TrainerMessage /> }, // ✅ nested under TrainerHome
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
