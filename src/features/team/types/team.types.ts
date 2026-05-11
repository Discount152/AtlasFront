export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** Optional focus areas for cards. */
  specialties?: string[];
};
