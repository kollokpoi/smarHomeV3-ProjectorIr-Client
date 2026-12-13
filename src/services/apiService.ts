import type { ApiErrorResponse, ApiResponse } from "@/types/api";
interface ProxyRequest {
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
    path: string
    headers?: Record<string, string>
    query?: string
    body?: any
    timeout?: number
}

export class ApiService {

    public setInput<T = any>(input: string) {
        return this.post<T>('?input=' + input)
    }

    public openApp<T = any>(app: string) {
        return this.post<T>('?openApp=' + app)
    }

    public sendCommand<T = any>(query: string) {
        return this.post<T>(
            '/projector',
            null,
            query,
        )
    }
    private async proxy<T = any>(config: ProxyRequest): Promise<ApiResponse<T>> {
        try {
            const cleanConfig = JSON.parse(JSON.stringify(config))
            const response = await window.DeviceSDK.callMethod<ApiResponse<T>>('proxy', cleanConfig)

            if (!response.success) {
                return response
            }

            return response
        } catch (error: any) {
            if (error?.success === false) {
                return error as ApiErrorResponse
            }
            return {
                success: false,
                message: error?.message || 'Неизвестная ошибка',
                timestamp: new Date().toISOString(),
            }
        }
    }

    private post<T = any>(path: string, body?: any, query?: string, headers?: Record<string, any>) {
        return this.proxy<T>({ method: 'POST', path, query, body, headers })
    }
}

export const apiService = new ApiService();