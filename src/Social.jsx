import React, {useState} from 'react'

function Social() {
    const media = [
        {
            icons:"fa-square-facebook",
            brand: "Facebook",
            follNo: 14.3,
            stating: "Follow Me"
        },{
            icons:"fa-square-instagram",
            brand: "Instagram",
            follNo: 23.5,
            stating: "Follow Me"
        },{
             icons:"fa-tiktok",
            brand: "Tiktok",
            follNo: 2.6,
            stating: "Follow Me"
        },{
            icons:"fa-square-youtube",
            brand: "YouTube",
            follNo: 1.78,
            stating: "Subscribe"
        }
    ]
  return (
    <>
        <br />
        <div id='list-of-social'>{
            media.map(function (i, idx) {
                return   <section>
            <i className={`fa-brands ${i.icons}`} id='fb-icon'></i>
            <div className="writings">
                <h4>{i.brand}</h4>
                <p>{i.follNo}M followers</p>
            </div>
            <button type="button" id='social-button'>{i.stating}</button>
        </section>
            })
        }</div>

<br />
<div className='fwd-bkwd-icon'>
    {/* <i className="fa-brands fa-web-awesome" id='front-icon'></i> */}
    <i className="fa-solid fa-chevron-right fa-rotate-180" id='front-icon'></i>
    <h3>Latest Videos</h3>
    {/* <i className="fa-brands fa-web-awesome" id='back-icon'></i> */}
    <i className="fa-solid fa-angle-right" id='back-icon'></i>
</div>
    </>
  )
}

export default Social