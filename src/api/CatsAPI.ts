

import { handleErrorsAxios } from '../utils/handleErrors'

import api from '../utils/axios'
import { type Cats } from '../types/index';

export async function getCats(filters: { name?: string; origin?: string; temperament?: string }): Promise<Cats | undefined> {
    try {
        const { data } = await api.get('breeds/', { params: filters })
        return data

    } catch (error) {
        handleErrorsAxios(error)
    }
}