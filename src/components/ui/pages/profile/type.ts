import { ChangeEvent, SyntheticEvent } from 'react';

export type TProfileField = 'name' | 'email' | 'password';

export type ProfileUIProps = {
  formValue: {
    name: string;
    email: string;
    password: string;
  };
  activeField: TProfileField | null;
  isFormChanged: boolean;
  handleSubmit: (e: SyntheticEvent) => void;
  handleCancel: () => void;
  handleEditField: (field: TProfileField) => void;
  handleInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  updateUserError?: string;
};
