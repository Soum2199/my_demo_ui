import React from 'react'

function Contacting() {
  return (
    <>
    <div className='picture-forms flex justify-evenly bg-gradient-to-l from-purple-300 to-pink-300'>
        <form action="post" className='bg-slate-50 p-1 m-2 h-7/12'>
            <i class="fa-regular fa-hand fa-shake bg-amber-100 rounded-lg text-amber-900">Hello</i>
            <h1 className='font-medium text-xl'>Let us Work Together on your<br />  next Project</h1>
            <p className='p-1 w-11/12'>consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc neck pellentesque nisl. Uth mauris bibendum</p>
            <br /> <label htmlFor="naming">Enter Name:</label><br />
            <input type="text"  className='bg-slate-100 border-1 border-gray-200 rounded-lg p-2 w-10/12 m-2 ' id="naming" placeholder='Enter your name' /> <br />
            <label htmlFor="emailing">Email adddress:</label><br />
            <input type="email"  className='bg-slate-100 border-1 border-gray-200 rounded-lg p-2 w-10/12 m-2 ' id="emailing" placeholder='email address'/> <br />
            <label htmlFor="msg">Send message:</label><br />
            <textarea  className='bg-slate-100 border-1 border-gray-200 rounded-lg p-2 w-10/12 m-2 ' id="msg" placeholder='send message'></textarea> <br />
<br /> <button type="button" className="btn btn-dark bg-gradient-to-l from-pink-600 to-orange-500 rounded-lg m-2 hover:bg-gradient-to-r from-pink-600 to-orange-500 rounded-lg">Send message</button>
        </form>
        {/* <img src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L3M5NS1tay04NDg2XzIucG5n.png" alt="" className='w-7/12 h-9/12'/> */}
        <img src="https://static.vecteezy.com/system/resources/previews/046/679/460/non_2x/young-woman-in-denim-jacket-smiling-looking-at-camera-on-isolated-transparent-background-png.png" alt="" className='w-7/12 h-8/12' />
       </div>
        <h3>Trusted partners:</h3>
        <ul className='flex flex-wrap justify-evenly'>
            <li> <img src="https://th.bing.com/th/id/R.7ecb22fd61fcaf57bf8b9a17b0098a63?rik=RbiQQpEI1GiB9Q&riu=http%3a%2f%2fwww.pngmart.com%2ffiles%2f4%2fNike-Logo-Transparent-Background.png&ehk=lWceA5o3dIB7BLwMnH9dZxYB1wbB40OxRA9QciQ%2fQc4%3d&risl=&pid=ImgRaw&r=0" alt="logos" className='size-10' /></li>
            <li> <img src="https://logos-world.net/wp-content/uploads/2020/11/Shell-Logo-1971-1995.png" alt="logos" className='size-10' /></li>
            <li> <img src="https://www.seekpng.com/png/full/19-199739_logo-png-transparent-background.png" alt="logos" className='size-10' /></li>
        </ul>
    
    </>
  )
}

export default Contacting