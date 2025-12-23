import React from 'react';
import MainLayout from './layout/MainLayout';
import { Route, Routes } from 'react-router-dom';

import CreateProductPage from './pages/CreateProduct/CreatePrd';
import ManagePrd from './pages/ManageProduct/ManagePrd';

function App(props) {
  return (
    <Routes>
      <Route path='/' element={<MainLayout />}>
        <Route path='create-product' element={<CreateProductPage />} />
        <Route path='manage-product' element={<ManagePrd/>}/>
      </Route>
    </Routes>
  );
}

export default App;