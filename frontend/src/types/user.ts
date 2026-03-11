export interface IUser {
  _id: string;
  username: string;
  age: number;
  hobbies: string[];
  popularityScore: number;
  createdAt: string;
}

export interface CreateUserInput {
  username: string;
  age: number;
  hobbies: string[];
}

export interface UpdateUserInput {
  username?: string;
  age?: number;
  hobbies?: string[];
}
