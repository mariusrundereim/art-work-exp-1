export type MediumSubtype = { id: string; name: string };
export type MediumType = {
  id: string;
  name: string;
  subtypes: MediumSubtype[];
};

export type UpdateForm = {
  title: string;
  mediumCategory: string;
  mediumSubtype: string;
  mediumCustom: string;
  description: string;
  location: string;
  imageUrl: string;
  imageAlt: string;
};

export const EMPTY_FORM: UpdateForm = {
  title: "",
  mediumCategory: "",
  mediumSubtype: "",
  mediumCustom: "",
  description: "",
  location: "",
  imageUrl: "",
  imageAlt: "",
};
