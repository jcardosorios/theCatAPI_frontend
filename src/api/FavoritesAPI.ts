

import { handleErrorsAxios } from '../utils/handleErrors'

import api from '../utils/axios'
import { type Favorite, type FavoriteForm, type Favorites } from '../types/index';

export async function createFavorite( formData : FavoriteForm) {
    try {
        const { data } = await api.post<string>('/favorites/', formData)
        return data
    } catch (error) {
        handleErrorsAxios(error)
    }
}

export async function getFavorites(): Promise<Favorites| undefined> {
    try {
        const { data } = await api.get('favorites/')
        return data

    } catch (error) {
        handleErrorsAxios(error)
    }
}

export async function deleteFavorite(id : Favorite['id']) {
    try {
        console.log(id)
        const { data } = await api.delete<string>(`/favorites/${id}/`)
        return data

    } catch (error) {
        handleErrorsAxios(error)
    }
}