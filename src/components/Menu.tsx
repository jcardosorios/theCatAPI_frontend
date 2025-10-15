import { Link, Navigate, Outlet, useLocation } from 'react-router-dom'

function Menu() {
    const location = useLocation()
    console.log(location.pathname)
    
    return (
        <div className="flex flex-row mx-2 ">
            <Link to={'/'}  className={` text-white flex-1 py-2 rounded-l-2xl cursor-pointer ${location.pathname === '/' ? 'bg-amber-800' : 'bg-amber-600'}`}>
                <button className='w-full  cursor-pointer'>
                    Explore
                </button>
            </Link>
            <Link to={'/favorites'} className={`text-white flex-1 py-2 rounded-r-2xl cursor-pointer ${location.pathname === '/favorites' ? 'bg-amber-800' : 'bg-amber-600'}`}>
                <button className='w-full  cursor-pointer'>
                    Favorites
                </button>
            </Link>
        </div>
    )
}

export default Menu