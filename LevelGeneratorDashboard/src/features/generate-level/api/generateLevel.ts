import { api } from '@/shared/api/baseApi';
import type {
    GenerateLevelRequest,
    GenerateLevelResponse
} from '@/entities/level';

export const generateLevel = async (
    data: GenerateLevelRequest
): Promise<GenerateLevelResponse> => {
    const response = await api.post<GenerateLevelResponse>(
        '/levels/generate',
        data
    );

    return response.data;
};