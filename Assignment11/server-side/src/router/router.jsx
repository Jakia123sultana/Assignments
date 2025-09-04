import {
    createBrowserRouter,
} from "react-router";
import RootLayout from "../Components/layouts/RootLayout";
import Banner from "../Components/shared/Banner";
import Home from "../Components/Home";
import Register from "../Components/Pages/Register";
import SignIn from "../Components/Pages/SignIn";

const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            {
                index: true,
                Component: Home,
                  loader: () => fetch(`http://localhost:3000/knowledges`)
            },
            // {
            //     path:'/jobs/:id',
            //     Component: JobDetails,
            //     loader: ({params}) => fetch(`http://localhost:3000/jobs/${params.id}`)
            // },
            // {
            //     path: 'jobApply/:id',
            //     element: <PrivateRoute><JobApply></JobApply></PrivateRoute>
            // },
            // {
            //     path: 'myApplications',
            //     element: <PrivateRoute><MyApplications></MyApplications></PrivateRoute>
            // },

            // {
            //     path:'addJob',
            //     element: <PrivateRoute><AddJob></AddJob></PrivateRoute>
            // },
            // {
            //     path: 'myPostedJobs',
            //     element: <PrivateRoute><MyPostedJobs></MyPostedJobs></PrivateRoute>
            // },
            // {
            //     path: 'applications/:job_id',
            //     element: <PrivateRoute><ViewApplications></ViewApplications></PrivateRoute>,
            //     loader: ({params}) => fetch(`http://localhost:3000/applications/job/${params.job_id}`)
            // },
            {
                path: 'register',
                Component: Register
            },
            {
                path: 'signIn',
                Component:SignIn
            }
        ]
    },
]);

export default router;