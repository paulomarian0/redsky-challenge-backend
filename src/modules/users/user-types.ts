export interface IUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  avatar_url?: string;
}

export interface IUpdateUserDTO extends IUser {}
export interface ICreateUserDTO extends Omit<IUser, "id"> {}
