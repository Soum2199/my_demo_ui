import React from 'react';

function Content() {
  return (
    <>
      <div className="swiper-slide">
        <div className="jo-reel">
          <div className="jo-reel-video position-relative">
            <video
              controls
              poster="assets/img/reel-thumb-1.jpg"
              src="https://videos.pexels.com/video-files/3402899/3402899-sd_506_960_25fps.mp4"
            ></video>
            <a href="#" className="link">
              <img src="assets/img/social-icon-1.png" alt="platform logo" /> Facebook Reel
            </a>
          </div>
          <div className="jo-reel-txt">
            <h4 style={{ color: 'black' }}>
              <a href="#">Can Robot Solve This ...?</a>
            </h4>
            <div className="jo-reel-info">
              <span>
                <i className="flaticon-bell"></i>
              </span>
              <span>16M views</span>
            </div>
          </div>
        </div>
      </div>

      <br />

      <div className="centralized-ones">
        <div className="detailed-navigoated">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold p-1 text-lg">What Will I Give You?</h2>
            <button
              type="button"
              className="btn btn-warning bg-gradient-to-r from-[#ff5a1d] to-[#c50773] hover:bg-gradient-to-l text-white p-1 m-1"
            >
              View All Services
            </button>
          </div>

          <hr className="my-2" />

          <div className="flex justify-between">
            <div className="flex flex-col w-2/5">
              {[
                'Brand Collaborations',
                'Empowering Creators',
                'Content Planner',
                'Relevant Content',
                'Social Media Management',
              ].map((item) => (
                <button
                  key={item} type="button"
                  className="btn btn-light hover:bg-gradient-to-l from-[#fc5f26] to-[#db0980] active:bg-gradient-to-l active:text-white hover:text-white p-[5px] border-none m-2 w-full"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="w-1/2 flex justify-center text-sm">
              <div className='bg-slate-50 w-full h-11/12 flex justify-center mr-1'>
                  <img
                    src="https://media.istockphoto.com/id/622438710/photo/the-head-of-office-greeting-team-member.jpg?s=2048x2048&w=is&k=20&c=sEt0s9GoYaqo3MYqK6P6E9gpmfSBJmbTi2IWpwOzfu0="
                    alt="client-handshakes"
                    className="rounded-2xl shadow-lg w-2/5 h-10/12 p-1"
                  />
                  <div className='written-part p-1 text-base'>
                      <h3 className='font-medium'>Statergy Development</h3>
                      <p>consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum nunc pharetra laoreet sed eget mauris. Donec eget fermentum libero, ac aliquet lectus.</p>
                      <ul className='list-disc'>
                        <li> <i className="fa-solid fa-circle text-sm font-thin text-teal-900"></i> Unlimited influencer search</li>
                        <li> <i className="fa-solid fa-circle text-sm font-thin text-teal-900"></i> Unlimited direct messages with freelancer.</li>
                        <li> <i className="fa-solid fa-circle text-sm font-thin text-teal-900"></i> Unlimited requests for with celebrities.</li>
                        <li> <i className="fa-solid fa-circle text-sm font-thin text-teal-900"></i> Unlimited project tracking</li>
                        <li> <i className="fa-solid fa-circle text-sm font-thin text-teal-900"></i> Unlimited Campaign monitoring</li>
                        <li> <i className="fa-solid fa-circle text-sm font-thin text-teal-900"></i>Goal Setting Begin by clearly defining</li>
                      </ul>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Content;
