import { useQuery } from '@tanstack/react-query'
import { getCats } from '../api/CatsAPI'
import { useState } from 'react'
import CatCard from '../components/cats/CatCard'
import Filters from '../components/cats/Filters'

function CatsView() {
    const [filters, setFilters] = useState({ name: '', origin: '', temperament: '' });

    const { data, isLoading, refetch } = useQuery({
        queryKey: ['cats'],
        queryFn: () => getCats(filters),

    })

    const cats = data ?? []
    
    if(isLoading) return 'Loading...'
    return (
        <div className='flex'>
            <div className='flex-1'>
                <Filters 
                    filters={filters}
                    setFilters={setFilters}
                    refetch={refetch}
                />
            </div>
            <div className='flex-3'>
                { data?.length == 0 ? <div>No se encontraron resultados</div> :
                    <>
                        <div className='text-lg font-black pb-4'> Se encontraron {data?.length} resultados</div>
                        <div className='grid grid-cols-3 gap-3'>
                        {cats.map(cat => (
                             <CatCard key={cat.id} cat={cat} />
                        ))}
                        </div>
                    </>
                }


            </div>
        </div>
    )
}

export default CatsView