import React from 'react'
import styleHome from "./Home.module.css"
import avataar from "../../assets/avataaars.svg"

export default function Home() {
    return <>

        <div className={`${styleHome.homeCom} py-5 mt-5 text-center text-white`}>
            <div className=' py-4'>
                <img src={avataar} className={`${styleHome.image}`} alt="" />
            </div>
            <div >
                <h2 className=' text-uppercase fs-1 fw-bolder mb-3'>start Framework</h2>
                <div className=" mb-3">
                    <i class="  fa-solid fa-star"></i>
                </div>
                <p>Graphic Artist - Web Designer - Illustrator</p>
            </div>
        </div>



    </>


}
