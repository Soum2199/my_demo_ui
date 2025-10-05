import React from 'react'

function Home() {
  return (
    <>
    <br /> <br />
<main className='justify-self-center'>
    <div className='writings'>
        <span className='text-black bg-white rounded-2xl w-1/3'> <i class="fa-regular fa-image text-blue-400 text-lg"></i> Toy has  <br /> liked. <i class="fa-solid fa-heart text-red-600"></i></span>
        <h1 className='text-white font-bold text-4xl tracking-wide'> I am Linda Susan, <br /> Beauty &amp; Lifestyle <br /> Influencer</h1>
        {/* <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse voluptate suscipit inventore beatae fugit vitae molestiae facere quis, pariatur nam perferendis, aliquam recusandae laboriosam neque ullam velit voluptas hare rerum!</p> */}
        <div className='button-arrange'><button type="button" className="btn btn-danger bg-gradient-to-r from-[#ff5a1d] to-[#c50773] hover:bg-gradient-to-l from-[#ff5a1d] to-[#c50773]">About me</button> <button type="button" className="btn btn-outline-light hover:text-white hover:bg-gradient-to-l from-[#ff5a1d] to-[#c50773]">Contact me</button></div>
    </div>
    {/* <img src="https://tse2.mm.bing.net/th/id/OIP.uQxSC6OMpbT6BSIhSyZyzwHaEK?pid=Api&P=0&h=180" alt="famous-logos" /> */}
    <img src="https://influtics.temptics.com/assets/img/banner-2-img.png" alt="girl-pics" className='h-5/6 pl-9'/>
    
</main>

    </>
  )
}

export default Home