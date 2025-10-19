import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import '@/App.css'
import "devicon/devicon.min.css";  
import { PublicRoutes } from './config/config';
import DefaultLayout from './app/DefaultLayout/index';
import AuthProvider from './AuthContext';


function App() {
  return ( 
    <Router>
        <AuthProvider>
        <Routes>
          {PublicRoutes.map((item,idx)=>{ 
            let Layout = DefaultLayout;
            if(item.layout) {
              Layout=item.layout
            }
            const Page= item.component;
              return (
                <Route
                  key={idx}
                  path={item.path}
                  element={
                    <Layout>
                      <Page/>
                    </Layout>
                  }
                />
              )
          })}
        </Routes>
    </AuthProvider>
      </Router>   
  )
}
export default App
