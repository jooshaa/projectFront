import React from 'react';

import cls from './Sidebar.module.css';
import { ArrowLeftIcon, NewCategoryIcon, ManagePrdctIcon, ManageCategIcon, NewPrdIcon, LogOutIcon } from '../../components';
import { NavLink } from 'react-router-dom';
// import ManagePrdct from '../../components/icons/ManagePrdct.icon';

function Sidebar(props) {
    return (
        <div className={cls.sidebar}>
            <div className={cls.crt_mng_logout}>

                <div className={cls.arrow_adm_wrapper}>
                    <div className={cls.arrow} >
                        <ArrowLeftIcon height={21} width={38} />
                    </div>

                    <div className={cls.admin_dash_box}>
                        <span className={cls.admin_dashboard}>Admin Dashboard</span>
                    </div>
                </div>


                <div className={cls.create_manage_wrapper}>
                    {/* <div className={cls.make_flex}> */}
                    <NavLink to="/create-product" className={({ isActive }) => (`${cls.make_flex} ${isActive ? cls.active : ""}`)}>
                        <div >
                            <NewPrdIcon />
                        </div>
                        <div>
                            <span>Manage product</span>
                        </div>
                    </NavLink>
                    {/* </div> */}

                    {/* <div className={cls.make_flex}> */}
                        <NavLink to="/manage-product" className={({isActive})=>(
                            `${cls.make_flex} ${isActive? cls.active:""}`
                        )}>
                            <div>
                                <ManagePrdctIcon />
                            </div>
                            <div>
                                <span>Create product</span>
                            </div>
                        </NavLink>

                    {/* </div> */}

                    <div className={cls.make_flex}>
                        <div>
                            <NewCategoryIcon />
                        </div>
                        <div>
                            <span>Create category</span>
                        </div>
                    </div>

                    <div className={cls.make_flex}>
                        <div>
                            <ManageCategIcon />
                        </div>
                        <div>
                            <span>Manage category</span>
                        </div>
                    </div>

                </div>

            </div>
            <div>
                <div className={cls.box_logout}>
                    <div>
                        <LogOutIcon />
                    </div>
                    <div>
                        <span>Log out</span>
                    </div>
                </div>
            </div>

        </div>


    );
}

export default Sidebar;