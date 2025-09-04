import React from 'react';
import { Outlet } from 'react-router';
import NavBar from '../shared/Navbar';
import LeftAside from '../shared/LeftAside';
import RightAside from '../shared/RightAside';
import Banner from '../shared/Banner';


const RootLayout = () => {
    return (
         <div>
  
          <NavBar/>
         <Outlet/>
    
    </div>
    );
};

export default RootLayout;