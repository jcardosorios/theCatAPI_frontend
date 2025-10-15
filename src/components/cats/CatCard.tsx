
import { toast } from 'react-toastify'
import type { Cat, FavoriteForm } from '../../types'
import { HeartIcon } from '@heroicons/react/20/solid'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createFavorite } from '../../api/FavoritesAPI'


function CatCard({ cat }: { cat: Cat }) {

  const queryClient = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: createFavorite,
    onError: (errors: string[]) => {
      errors.forEach((msg) => toast.error(msg))
    },
    onSuccess: () => {
      toast.success("Agregado a favorito exitosamente")
      queryClient.invalidateQueries({ queryKey: ['favorite', cat.id] })
    }
  })

  const handleClick = () => {

    const formData: FavoriteForm = {
      breed_id : cat.id,
      breed_name : cat.name,
      breed_data : cat,
      is_available : true
    }

    mutate(formData)
  }

  return (
    <>
      <div className='flex flex-col w-full relative'>
        <div className='w-full aspect-square overflow-hidden rounded-t-lg'>
          {cat?.image?.url ? (
            <img src={cat.image?.url} alt={cat.name} className='w-full h-full object-cover' />
          ) : (
            <>No hay foto</>
          )}
          <button className='absolute top-1 right-1 cursor-pointer  '
            onClick={handleClick}
          ><HeartIcon className="w-10 h-10  bg-white rounded-full p-1 border text-gray-300 hover:text-gray-400" /></button>
        </div>
        <div className='rounded-b-lg bg-white p-2'>
          <h2 className='text-lg font-bold'>{cat.name}</h2>
          <p><span className='font-bold'>Origin: </span>{cat.origin}</p>
          <p><span className='font-bold'>Temperament: </span>{cat.temperament}</p>
        </div>
      </div>
    </>
  )
}

export default CatCard