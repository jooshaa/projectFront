import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

import cls from './Layout.module.css';
import { Outlet } from 'react-router-dom';

function MainLayout(props) {
    const { children } = props;

    return (
        <div className={cls.wrapper}>
            <Sidebar />
            <div className={cls.main}>
                <Navbar />
                <div className={cls.children}>
                    <Outlet />
                </div>
            </div>
        </div>
    );
}

export default MainLayout;