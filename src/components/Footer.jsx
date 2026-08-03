
const Footer = () => {

  const today = new Date();
  const fullDate = {
    day: 'numeric',
    weekday: 'short',
    month: 'short',
    year: 'numeric'
  }
  return (
    <footer className='absolute z-10 bottom-0 w-full h-[10%]
    backdrop-blur-sm hover:border-t
     transition-all duration-200 ease-in-out flex justify-center items-center
     hover:border-black hover:shadow-[0px_0px_20px_5px_#333] hover:backdrop-blur-[10px]
    '>
      <p className="text-white inline-block">{today.toLocaleDateString('en-Us', fullDate)}</p>
    </footer>
  )
}

export default Footer