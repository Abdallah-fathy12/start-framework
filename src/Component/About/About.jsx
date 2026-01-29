import React from 'react'
import styleAbout from "./About.module.css"

export default function About() {
  return <>

    <div className={`${styleAbout.aboutCom} mt-5 py-5 text-white text-center`}>

      <div className=' py-5 mt-3'>
        <h2 className='text-center text-uppercase fs-1 fw-bolder mb-3'>ABOUT COMPONENT</h2>
        <i class="  fa-solid fa-star"></i>
      </div>
      <div className="container pb-5">
        <div className="row pb-5 mb-5">
          <div className="col-lg-6">
            <p>
              Freelancer is a free bootstrap theme created by Route.
              The download includes the complete source files
              including HTML, CSS, and JavaScript as well as optional
              SASS stylesheets for easy customization.
            </p>
          </div>
          <div className="col-lg-6">
            <p>
              Freelancer is a free bootstrap theme created by Route.
              The download includes the complete source files
              including HTML, CSS, and JavaScript as well as optional
              SASS stylesheets for easy customization.
            </p>
          </div>
        </div>
      </div>

    </div>
    {/* <h2 className='text-center text-uppercase fs-1 fw-bolder mb-3'>ABOUT COMPONENT</h2>
    <p>
      Freelancer is a free bootstrap theme created by Route.
      The download includes the complete source files including
      HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
    </p> */}
  </>
}
