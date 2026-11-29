export type Testimonial = {
  id: string;
  author: string;
  role?: string;
  content: string;
  rating?: number;
  project?: string;
  approved: boolean;
};

// Empty until client approves testimonials
export const testimonials: Testimonial[] = [];
