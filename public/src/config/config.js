import Home from '@/app/page/home.jsx'
import Login from '@/app/page/Login.jsx'
import Unheader from '@/app/DefaultLayout/Unheader'
import Register from '@/app/page/register'

const PublicRoutes=[
    {path:'/', component: Home},
    {path:'/login', component: Login, layout: Unheader},
    {path:'/register', component: Register, layout: Unheader},
]
export {PublicRoutes}