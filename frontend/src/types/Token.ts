export interface Token {
  role: "user" | "admin" | "super-admin" | "visitor" | "hr";
  id: number;
  fullname: string;
  email: string;
  companyId: number;
  companyName: string;
}

export interface Subscription {
  status: "trial" | "active" | "expired";
  subscriptionEndsAt: string;
  companyEmail: string;
  usage: {
    users: {
      used: number;
      limit: number;
      perItemPrice: number | null;
    };
    projects: {
      used: number;
      limit: number;
      perItemPrice: number | null;
    };
    sdsSearch: {
      used: number;
      limit: number;
      perItemPrice: number | null;
    };
    sdsSave: {
      used: number;
      limit: number;
      perItemPrice: number | null;
    };
  };
}
