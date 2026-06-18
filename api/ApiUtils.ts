import axios from 'axios';

export default class ApiUtils {
  static async login(email: string, password: string): Promise<string | null> {
    try {
      const base = process.env.API_BASE_URL || process.env.BASE_URL || '';
      const url = `${base.replace(/\/$/, '')}/api/auth/login`;
      const resp = await axios.post(url, { email, password }, { timeout: 10000 });
      const token = resp.data?.token || resp.data?.accessToken || null;
      return token;
    } catch (err) {
      return null;
    }
  }
}
