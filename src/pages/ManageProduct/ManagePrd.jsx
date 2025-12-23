import React from 'react';
import cls from './ManagePrd.module.css'
import img from "./assets/image.png"
import { ManagePrdctIcon } from '../../components';

function ManagePrd(props) {
    return (
        <div className={cls.wrapper}>

            <div className={cls.card}>
                <div className={cls.img_box}>
                    <img className={cls.img} src={img} alt="img" />
                </div>
                
                <div>
                    <div>
                    <p>material soko</p>
                    </div>

                    <div>
                        <div>
                            <div>111s11</div>
                            <div>11111</div>
                        </div>

                        <div>
                            <div><ManagePrdctIcon/></div>
                            <div></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ManagePrd;