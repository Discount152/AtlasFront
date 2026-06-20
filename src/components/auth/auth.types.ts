export type AuthRouteSwitchLink = {
  prompt: string;
  label: string;
  href: string;
};

export type AuthHelperWorkItem = {
  title: string;
  description: string;
  status: string;
};

export type AuthHelperRailContent = {
  kicker: string;
  title: string;
  description: string;
  workItems?: readonly AuthHelperWorkItem[];
  footnote?: string;
};

export type AuthProgressStep = {
  label: string;
};
