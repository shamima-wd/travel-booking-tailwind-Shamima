import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className='bg-blue-700 text-white shadow-md'>
      <div className='max-w-7xl mx-auto flex items-center justify-between px-6 py-4'>
        <h1 className='text-3xl font-bold tracking-wide'>Travel Booking</h1>

        <div className='flex gap-8 text-lg font-medium'>
          <Link className='hover:text-yellow-300 duration-200' to='/'>Home</Link>
          <Link className='hover:text-yellow-300 duration-200' to='/destinations'>Destinations</Link>
          <Link className='hover:text-yellow-300 duration-200' to='/contact'>Contact</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar