import { HeartIcon } from '@heroicons/react/20/solid'
import { Link } from 'react-router-dom'

function NoFavorites() {
    return (
        <div className="h-[400px] w-full flex flex-col items-center justify-center gap-4 text-center">
            <HeartIcon className="w-10 h-10 text-white" />
            <p className=" text-lg">No tienes favoritos aún</p>
            <Link to={'/'}>
                <button className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600 transition">
                    Encuentra tus gatos favoritos
                </button>
            </Link>
        </div>

    )
}

export default NoFavorites