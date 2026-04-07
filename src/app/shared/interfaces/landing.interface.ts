export interface INavLink {
  label: string;
  path: string;
}

export interface IContactData {
  telegram: string;
  telegramDisplay: string;
  address: string;
  email: string;
  locationLink: string;
}

export interface IServiceItem {
  title: string;
  icon: string;
  description: string;
}

export interface ITestimonialItem {
  text: string;
  author: string;
}

export interface IFaqItem {
  question: string;
  answer: string;
}
