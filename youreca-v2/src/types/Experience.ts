export interface Experience {
  id: string;
  userId: string;
  companyName: string;
  jobTitle: string;
  startDate: string | Date;
  endDate: string | Date | null;
}