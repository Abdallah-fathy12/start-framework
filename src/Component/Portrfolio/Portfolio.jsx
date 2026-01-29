import React from 'react'
import stylePort from "./Portfolio.module.css"
import poert1 from "../../assets/poert1.png"
import poert2 from "../../assets/port2.png"
import poert3 from "../../assets/port3.png"



export default function Portfolio() {
    return <>
        <div className={` mt-5 pt-5 text-center ${stylePort.portCom}`}>
            <h2 className='text-center text-uppercase fs-1 fw-bolder mb-3 pt-5'>Portfolio section</h2>
            <i class="  fa-solid fa-star mb-4"></i>
        </div>
        <div className="container">
            <div className="row py-4 g-5 ">
                <div className={`col-lg-4 ${stylePort.portImage}`}>
                    <img className=' w-100 rounded-3' src={poert1} alt="poert" />
                    {/* <caption ><i class="fa-solid fa-plus"></i></caption> */}
                </div>
                <div className={`col-lg-4 ${stylePort.portImage}`}>
                    <img className=' w-100 rounded-3' src={poert2} alt="poert" />
                </div>
                <div className={`col-lg-4 ${stylePort.portImage}`}>
                    <img className=' w-100 rounded-3' src={poert3} alt="poert" />
                </div>
                 <div className={`col-lg-4 ${stylePort.portImage}`}>
                    <img className=' w-100 rounded-3' src={poert1} alt="poert" />
                </div>
                <div className={`col-lg-4 ${stylePort.portImage}`}>
                    <img className=' w-100 rounded-3' src={poert2} alt="poert" />
                </div>
                <div className={`col-lg-4 ${stylePort.portImage}`}>
                    <img className=' w-100 rounded-3' src={poert3} alt="poert" />
                    
                </div>
            </div>
        </div>
    </>
}
