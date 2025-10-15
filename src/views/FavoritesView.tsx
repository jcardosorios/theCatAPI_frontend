import { useQuery } from "@tanstack/react-query"
import { getFavorites } from "../api/FavoritesAPI"

import NoFavorites from "../components/favorites/NoFavorites"
import FavoriteCard from "../components/favorites/FavoriteCard"


function FavoritesView() {

  const { data, isLoading } = useQuery({
    queryKey: ['favorites'],
    queryFn: getFavorites
  })

  const favorites = data ?? []

  if (isLoading) return 'Loading...'
  if (favorites.length == 0) return <NoFavorites />

  return (
    <div className='flex-4'>
      {data?.length == 0 ? <div>No se encontraron resultados</div> :
        <>
          <div className='text-lg font-black pb-4'> Se encontraron {data?.length} resultados</div>
          <div className='grid grid-cols-3 gap-3'>
            {favorites.map(favorite => (
              <FavoriteCard key={favorite.breed_id} favorite={favorite} />
            ))}
          </div>
        </>
      }


    </div>
  )
}

export default FavoritesView