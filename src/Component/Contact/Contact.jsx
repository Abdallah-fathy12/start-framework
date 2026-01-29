import React from 'react'
import styleContact from "./Contact.module.css"

export default function Contact() {
    return <>
        <div className={` mt-5 py-5 text text-center ${styleContact.contactCom}`}>
            <h2 className='text-center text-uppercase fs-1 fw-bolder mt-5'>conatct section</h2>
            <i class="  fa-solid fa-star mb-4"></i>
        </div>
        <div className=' w-50 m-auto pb-5'>
            <div>
                <label for="name"></label>
                <input type='text' name='name' id='name' className=' form-control' placeholder='userName' />
            </div>
            <div>
                <label for="age"></label>
                <input type='number' name='age' id='age' className=' form-control' placeholder='userAge' />
            </div>
            <div>
                <label for="email"></label>
                <input type='email' name='email' id='email' className=' form-control' placeholder='userEmail' />
            </div>
            <div>
                <label for="pasword"></label>
                <input type='password' name='password' id='password' className=' form-control' placeholder='userPassword' />
            </div>
            <button className={` mt-3 text-white rounded p-2 ${styleContact.btn}`}>send Message</button>
        </div>
    </>
}
