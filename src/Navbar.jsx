// import React from 'react'

// function Navbar() {
//   return (
//     <>
//         <header className="App-header">
//         <img src="https://freepnglogo.com/images/all_img/1707837011slack-logo-transparent.png" alt="logo-image" height={34} width={69} />
//         <nav>
//           <ul>
//             <li>Home</li>
//             <li>About</li>
//             <li>Streaming Videos</li>
//             <li>Pages</li>
//             <li>Blogs</li>
//             <li>Contact Me</li>
//           </ul>
//         </nav>
//         <button type="submit" id='Sign-in-button'>Sign in</button>
//       </header>
//     </>
//   )
// }

// export default Navbar

import React from 'react'

function Navbar() {
  return (
    <>
        <header className="header">
      <nav className="header-nav">
        <div className="logo"> 
	<img src="https://influtics.temptics.com/assets/img/logo.svg" alt="logos" />
        </div>
        <ul className="nav-links">
          <li>Home</li>
          <li>About Me</li>
          <li >Pages ▾
            <ul className="dropdown-menu">
              <li><a className="dropdown-item" href="#"> Video Shop</a></li>
              <li><a className="dropdown-item" href="#"> Services</a></li>
              <li><a className="dropdown-item" href="#"> Pricing</a></li>
              <li><a className="dropdown-item" href="#"> Blog</a></li>
              <li><a className="dropdown-item" href="#"> Contact</a></li>
            </ul>
          </li>
          <li>Blog</li>
          <li>Contact</li>
        </ul>
        {/* <div className="header-buttons ">
          <button>Sign Up</button>
          <button>Sign In</button>
        </div> */}
      </nav>
      <div className="header-top">
        <button className='btn btn-danger text-xl text-white bg-gradient-to-r from-[#ff5a1d] to-[#c50773] hover:bg-gradient-to-l from-[#ff5a1d] to-[#c50773]'>+ Follow Me</button>
        {/* Social icons */}
      </div>
    </header>
    </>
  )
}

export default Navbar