import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from '../pages/user/Home';
import Shop from '../pages/user/Shop';
import Checkout from '../pages/user/Checkout';
import ProductDetail from '../pages/user/ProductDetail';
import Cart from '../pages/user/Cart';
import Dashbord from '../pages/seller/Dashboard';
import Customers from '../pages/seller/Customers';
import ManageProducts from '../pages/seller/ManageOrders';
import ManageOrders from '../pages/seller/ManageOrders';
import Settings from '../pages/seller/Settings';
import Register from '../pages/auth/Register';
import Login from '../pages/auth/Login';
import ResetPassword from '../pages/auth/ResetPassword';
import ForgetPassword from '../pages/auth/ForgotPassword';
import Profile from '../pages/Profile';

const Routing = () => {
  return (
    <div>
        <Routes>
            {/* user */}
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/productdetail" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            {/* seller */}
            <Route path="/customers" element={<Customers />} />
            <Route path="/dashbord" element={<Dashbord />} />
            <Route path="/manageorders" element={<ManageOrders />} />
            <Route path="/manageproducts" element={<ManageProducts />} />
            <Route path="/settings" element={<Settings />} />
            {/* Auth */}
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgetpassword" element={<ForgetPassword />} />
            <Route path="/resetpassword" element={<ResetPassword />} />
            {/*Profile*/} 
            <Route path='/profile' element={<Profile/>}/>
        </Routes>
    </div>  )}

export default Routing
