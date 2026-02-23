import React from "react";
import { type FieldPath, type FieldValues } from "react-hook-form";

export const FormFieldContext =
  React.createContext<FormFieldContextValue | null>(null);

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};
