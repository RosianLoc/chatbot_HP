import Header from "../Component/Header";

function DefaultLayout({children}) {
    return ( 
        <div className='relative z-0  dark:bg-gray-800' >
          <Header/>
          {children}
      </div>
     );
}

export default DefaultLayout;