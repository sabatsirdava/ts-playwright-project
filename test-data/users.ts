import { User } from '../src/types';
import { UserType } from '../src/enums/user-type';

export const users: Record<UserType, User> = {
  [UserType.STANDARD]: {
    username: 'standard_user',
    password: 'secret_sauce',
    type: UserType.STANDARD,
  },
  [UserType.LOCKED]: {
    username: 'locked_out_user',
    password: 'secret_sauce',
    type: UserType.LOCKED,
  },
  [UserType.PROBLEM]: {
    username: 'problem_user',
    password: 'secret_sauce',
    type: UserType.PROBLEM,
  },
};
