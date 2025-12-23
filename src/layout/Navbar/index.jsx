import React from 'react';

import cls from './Navbar.module.css';

function Navbar(props) {
    return (
        <div className={cls.navbar}>
            <p className={cls.title}>Example Title</p>
        </div>
    );
}

export default Navbar;