import {BrowserRouter, Routes, Route} from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import CatsView from './views/CatsView'
import FavoritesView from './views/FavoritesView'

export default function Router(){
    return(
        <BrowserRouter>
            <Routes>
                <Route element={<AppLayout />}>
                    <Route path='/' element={<CatsView />} index/>
                    <Route path='/favorites' element={<FavoritesView />}/>
                </Route>
                {/* <Route element={<AuthLayout />}>
                    <Route path='*' element={<NotFound />}/>
                </Route> */}
            </Routes>
        </BrowserRouter>
    )
}