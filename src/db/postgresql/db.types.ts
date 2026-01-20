export interface DbUser {
  id: number;
  email: string;
  role: string;
  status: string;
  created_at?: Date;
}
