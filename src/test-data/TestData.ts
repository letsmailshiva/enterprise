import path from 'path';
import fs from 'fs';

export type User = { name: string; email: string; password: string };

export default class TestData {
  static loadUsers(): User[] {
    const file = path.resolve(process.cwd(), 'enterprise-playwright-framework', 'test-data', 'users.json');
    const raw = fs.readFileSync(file, 'utf-8');
    const parsed = JSON.parse(raw);
    return parsed.users as User[];
  }
}
