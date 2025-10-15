
import { toast } from 'react-toastify'
import type {  Favorite } from '../../types'
import { HeartIcon } from '@heroicons/react/20/solid'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteFavorite } from '../../api/FavoritesAPI'

interface FavoriteCardProps {
  favorite: Favorite;
}

function FavoriteCard({favorite} : FavoriteCardProps ) {

  const queryClient = useQueryClient()
  const deleteFavoriteMutation = useMutation({
    mutationFn: deleteFavorite,
    onError: (errors: string[]) => {
      errors.forEach((message) => toast.error(message))
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] })
      toast.success("Eliminado exitosamente")
    }

  })

  const handleClick = async () => {
    await deleteFavoriteMutation.mutateAsync(favorite.id)
  }

  return (
    <>
      <div className='flex flex-col w-full relative'>
        <div className='w-full aspect-square overflow-hidden rounded-t-lg'>
          {favorite?.breed_data.image?.url ? (
            <img src={favorite.breed_data.image?.url} alt={favorite.breed_name} className='w-full h-full object-cover' />
          ) : (
            <>No hay foto</>
          )}
          <button className='absolute top-1 right-1 cursor-pointer  '
            onClick={handleClick}
          ><HeartIcon className="w-10 h-10  bg-white rounded-full p-1 border text-red-300 hover:text-red-400" /></button>
        </div>
        <div className='rounded-b-lg bg-white p-2'>
          <h2 className='text-lg font-bold'>{favorite.breed_data.name}</h2>
          <p><span className='font-bold'>Origin: </span>{favorite.breed_data.origin}</p>
          <p><span className='font-bold'>Temperament: </span>{favorite.breed_data.temperament}</p>
        </div>
      </div>
    </>
  )
}

export default FavoriteCard