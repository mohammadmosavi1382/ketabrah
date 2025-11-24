
import logo from "../assets/images/logo.png"
// import React, { useState } from 'react';
import Hose from "../assets/images/house.svg"
import albums from "../assets/images/album.svg"
import headphone from"../assets/images/headphones.svg"
import poshtiban from "../assets/images/poshtibani.svg"
import { Search, User} from 'lucide-react';
import ketabrah from "../assets/images/ketabrah.svg"
const Header = () => {
  return (
    <>
      <header className=" bg-white w-screen   border-b border-gray-200  gap-4 flex flex-col items-center p-4 ">
        <div className="container  w-screen px-4">
    
          <div className="flex flex-row-reverse items-center gap-4  justify-between py-3">
       
            <div className="flex items-center">
            <img className="  h-10 w-35" src={logo} alt="" />
            </div>
            <div className=" rounded-xl px-3   w-full ">
                
              <div className="relative ">
                
                <input
                 
                  type="search"
               placeholder="جستجوی کتاب، نویسنده، ناشر"
              dir="rtl"    
               className="bg-gray-100 placeholder:opacity-50 text-black w-full px-4 py-2 pr-12 border  border-gray-300 rounded-lg  rounded-xl px-5 pr-12  rounded-md h-10 w-full"
               
               />
                <Search className=" items-start absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              
              </div>
            </div>

            {/* منوی کاربر */}
            <div className="flex items-center space-x-4 space-x-reverse">
              {/* دکمه‌های موبایل */}
              <button className="md:hidden p-2">
                <Search className="w-6 h-6 text-gray-600" />
              </button>
              
              {/* آیتم‌های منو */}
              <button className=" w-37 h-10 bg-gray-200  text-black flex flex-row-reverse hover:text-blue-600">
                <User className="w-6 h-6" />
                <span className="hidden lg:inline mr-2 text-sm">ورود / ثبت‌نام</span>
              </button>
            </div>
          </div>

          <div className="flex flex-row-reverse gap-4  w-full text-black ">
            <div className="flex items-center p-2 gap-2 justify-between">
           
            <p className="text-black  ">خانه</p>
            <img src={Hose} />
            </div>
            <div className="flex flex-row-reverse items-center p-2 gap-2 ">
           <img src={albums} alt="" />
            <p  className="">کتاب‌های الکترونیکی</p>
            </div>
            <div className="flex flex-row-reverse items-center p-2 gap-2 justify-between">
                <img src={headphone} alt="" />
            <p className="text-sm text-black">کتاب صوتی</p>
            </div>
            <div className="flex flex-row-reverse items-center p-2 gap-2 justify-between">
                <img src={poshtiban} alt="" />
            <p  className="text-black font-black">پشتیبانی </p>
            </div>
           
            <div className="flex flex-row items-center ">
                <div className="flex flex-row-reverse ">
                    <img src={ketabrah} className="w-10 h-5" />
                <p className="text-green-500 font-bold  text-center items-center  ">
                    اپلیکیشن کتابراه
                </p>
                </div>
          

            </div>
        
                
          </div>
         
      

        </div>
      
      </header>
    
    </>
  );
};

export default Header;