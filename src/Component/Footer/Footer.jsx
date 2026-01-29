import React from 'react'
import styleFooter from "./Footer.module.css"

export default function Footer() {
  return <>

    <div  className={styleFooter.footerCom}>
      <div className={`container text-center py-5 `}>
        <div className={`row  py-5 `}>
          <div className="col-lg-4 ">
            <div class={` ${styleFooter.footerCom}`}>
              <h3 className=' text-uppercase'>location</h3>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>
          </div>
          <div className="col-lg-4 ">
            <div class={` ${styleFooter.footerCom}`}>
              <h3 className=' text-uppercase'>AROUND THE WEB</h3>

              <div className=' d-flex justify-content-center'>

                <div className={` ${styleFooter.icons}`}><i class="fa-brands fa-facebook m-2"></i></div>
                <div className={` ${styleFooter.icons}`}><i class="fa-brands fa-twitter m-2"></i></div>
                <div className={` ${styleFooter.icons}`}><i class="fa-brands fa-linkedin-in m-2"></i></div>
                <div className={` ${styleFooter.icons}`}><i class="fa-solid fa-globe m-2"></i></div>

              </div>

            </div>
          </div>
          <div className="col-lg-4 ">
            <div class={` ${styleFooter.footerCom}`}>
              <h3 className=' text-uppercase'>ABOUT FREELANCER</h3>
              <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
            </div>
          </div>

        </div>
      </div>
    </div>
    <div className={styleFooter.footerCopy}>
       <p className=' text-white text-center py-4'>Copyright © Your Website 2021</p>
    </div>
  </>
}
