import Logo from '../img/Mohsinpic.jpg';

const HeaderActicle1 = () => {
  return (
    <article className=' w-[5%] h-full mt-3 transition-all duration-200 ease-in-out
         group-focus/mlr:ml-3 group-hover/mlr:ml-3
         '>
          <img src={Logo} alt="builder logo" className='custom-h-w m-2 -translate-y-0.5
          rounded-full border-none outline-none
          transition-all duration-800 ease-in-out pointer-events-none
           group-focus/mlr:shadow-[0px_0px_20px_5px_#4ade80] group-focus/mlr:transform
           group-focus/mlr:rotate-360
           group-hover/mlr:shadow-[0px_0px_20px_5px_#4ade80] group-hover/mlr:transform
           group-hover/mlr:rotate-720' />
      </article>
  )
}

export default HeaderActicle1