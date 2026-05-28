import axios from 'axios';
import { CryptoApiResponse } from '../types/crypto';

const API_URL = 'https://api.coinlore.net/api/tickers/';

export class CryptoService {
  async getCryptoData(): Promise<CryptoApiResponse> {
    try {
      const response = await axios.get<CryptoApiResponse>(API_URL);
      return response.data;
    } catch (error) {
      console.error('Error fetching crypto data:', error);
      throw new Error('Failed to fetch cryptocurrency data');
    }
  }

  async getCryptoDataWithLimit(limit: number = 100): Promise<CryptoApiResponse> {
    try {
      const response = await axios.get<CryptoApiResponse>(`${API_URL}?start=0&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching crypto data:', error);
      throw new Error('Failed to fetch cryptocurrency data');
    }
  }
}

export default new CryptoService();
