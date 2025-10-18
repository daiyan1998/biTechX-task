import { apiClient } from "../client"
import { endpoints } from "../endpoints"

export const authService = {
    login: async (credentials: {email: string}) => {
        const {data} = await apiClient.post(endpoints.login, credentials)
        return data
    }
}