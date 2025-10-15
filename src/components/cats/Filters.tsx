
interface FiltersProps {
    filters: { name: string, origin: string, temperament: string }
    setFilters: React.Dispatch<React.SetStateAction<{
        name: string;
        origin: string;
        temperament: string;
    }>>
    refetch: () => void
}



function Filters({ filters, setFilters, refetch }: FiltersProps) {

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        refetch()
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault()
        setFilters({ ...filters, [e.target.name]: e.target.value })
    }


    return (
        <div className='px-5'>
            <h2 className='text-xl font-black pb-3'>Filtros</h2>
            <form onSubmit={handleSubmit} className='flex flex-col gap-5 align-middle justify-center'>
                <div className='flex flex-col px-3'>
                    <label htmlFor="name">Nombre</label>
                    <input type="text"
                        id='name' name='name'
                        className='px-2 py-3 bg-white rounded-xl border border-gray-500'
                        value={filters.name}
                        onChange={(e) => handleChange(e)} />
                </div>
                <div className='flex flex-col px-3'>
                    <label htmlFor="origin">Origen</label>
                    <input type="text"
                        id='origin' name='origin'
                        className='px-2 py-3 bg-white rounded-xl border border-gray-500'
                        value={filters.origin}
                        onChange={(e) => handleChange(e)} />
                </div>
                <div className='flex flex-col px-3'>
                    <label htmlFor="temperament">Temperamento</label>
                    <input type="text"
                        id='temperament' name='temperament'
                        className='px-2 py-3 bg-white rounded-xl border border-gray-500'
                        value={filters.temperament}
                        onChange={(e) => handleChange(e)} />
                </div>
                <button type="submit" className='bg-amber-500 rounded-md py-2 w-50 mx-auto hover:bg-amber-600' >Buscar</button>
            </form>
        </div>
    )
}

export default Filters