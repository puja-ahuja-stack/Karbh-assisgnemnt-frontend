export interface IUser {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ITag {
  id: number;
  name: string;
}

export interface ITask {
  id: number;
  title: string;
  description: string;
  status: "pending" | "in_progress" | "completed";
  due_date: string;
  created_at: string;
  updated_at: string;
  tags: ITag[];
}
