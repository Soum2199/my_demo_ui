import React from 'react'

function Footer() {
  return (
    <>
    <footer>
        <div className='bg-gradient-to-r from-orange-600 to-amber-500 rounded-lg flex justify-around'>
           <img src="https://influtics.temptics.com/assets/img/logo.svg" alt="logos" className='p-2'/>
           <input type="email" placeholder='Email address' className='p-2 rounded-md' /> 
           <button type="button" class="btn btn-danger border-none p-2 m-3 rounded-lg bg-gradient-to-r from-[#ff5a1d] to-[#c50773] hover:bg-gradient-to-l from-[#ff5a1d] to-[#c50773]">Get Newsletter</button>
           <ul className='flex flex-wrap'>
            <li className='p-1 border-1 border-white m-2 rounded-full hover:bg-gradient-to-r from-pink-600 to-orange-500'><i className="fa-brands fa-facebook text-lg p-2 text-slate-50 m-2 cursor-pointer"></i></li>
            <li className='p-1 border-1 border-white m-2 rounded-full hover:bg-gradient-to-r from-pink-600 to-orange-500'><i className="fa-brands fa-twitter text-lg p-2 text-slate-50 m-2 cursor-pointer"></i></li>
            <li className='p-1 border-1 border-white m-2 rounded-full hover:bg-gradient-to-r from-pink-600 to-orange-500'><i className="fa-brands fa-instagram text-lg p-2 text-slate-50 m-2 cursor-pointer"></i></li>
            <li className='p-1 border-1 border-white m-2 rounded-full hover:bg-gradient-to-r from-pink-600 to-orange-500'><i className="fa-brands fa-youtube text-lg p-2 text-slate-50 m-2 cursor-pointer"></i></li>
           </ul>
        </div>
        
        <article className=' flex justify-self-center'>
            <div className='first-part p-2'>
                <h5 className='font-semibold text-xl'>Get in touch with:</h5>
                <a href="contact.me@gmail.com" className='font-sans font-medium hover:underline'>contact.me@gmail.com</a>
            </div>
            <div className="second-part p-1">
            <h5 className='font-semibold text-xl'>Browse Categories</h5>
            <ul className='grid grid-rows-3 grid-cols-2'>
                <li><a className='footer-links p-1' href="#">Music</a></li>
                <li><a className='footer-links p-1' href="#">Sports</a></li>
                <li><a className='footer-links p-1' href="#">Gaming</a></li>
                <li><a className='footer-links p-1' href="#">Art</a></li>
                <li><a className='footer-links p-1' href="#">Fashion</a></li>
                <li><a className='footer-links p-1' href="#">Photography</a></li>
            </ul>
            </div>
            <div className='third-part p-1'>
<h5 className='font-semibold text-xl'>Instagram Feeds</h5>
<div className='flex flex-wrap'>
  <img src="https://media.istockphoto.com/id/1290732868/photo/portrait-of-a-young-woman-with-a-beautiful-smile-stock-photo.jpg?s=2048x2048&w=is&k=20&c=b_A_rMkNQm1A_d-nJstSS8wYndhQX-mEZkr5pFBRhDA=" alt="makeup-pic-1"  className='size-14 rounded-md p-1'/>
  <img src="https://plus.unsplash.com/premium_photo-1685080293173-db5fe753acef?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="makeup-pic-2" className='size-14 rounded-md p-1' />
  <img src="https://images.unsplash.com/photo-1515390530006-ce2646badc76?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="makeup-pic-3" className='size-14 rounded-md p-1' />
</div>
            </div>
        </article>
     <hr />
     <p className='p-1'>Copywrights &copy; {new Date().getFullYear()} Developed by Influtics.</p>
    </footer>
    </>
  )
}

export default Footer