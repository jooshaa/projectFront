import React from 'react';
import cls from './CreatePrd.module.css'

function CreateProductPage(props) {
    return (
        <div className={cls.wrapper}>
            {/*onSubmit={handleSumbit}*/}
            <form className={cls.form} >

                <div>
                    <p>Title</p>
                    <input className={cls.inputs} type="text" />
                </div>

                <div>
                    <p>Price</p>
                    <input className={cls.inputs} type="text" />
                </div>

                <div>
                    <p>Img-url</p>
                    <input className={cls.inputs} type="text" />
                </div>

                <div>
                    <p>Category</p>
                    <select name="category" className={`${cls.inputs} ${cls.select}`} >
                        <option value="">Choose</option>
                        <option value="technic">Technic</option>
                        <option value="instrument">Instrument</option>
                    </select>
                </div>

                <div>
                    <p>Desc</p>
                    <input className={`${cls.inputs} ${cls.desc_inpt}`} type="text" />
                </div>

                <button className={cls.button} type="submit">Create</button>
            </form>

        </div>
    );
}

export default CreateProductPage;