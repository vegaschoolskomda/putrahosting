export interface TemplateItem {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  image: string;
  popular: boolean;
}

export const TEMPLATES: TemplateItem[] = [
  {
    id: 'basic',
    name: 'Basic Starter',
    description: 'Simple landing page for personal or basic business needs',
    price: 50000,
    features: ['1 Page Landing', 'Responsive Design', 'Basic Layout', '1x Revision'],
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kaW5nJTIwcGFnZSUyMHdlYnNpdGV8ZW58MXx8fHwxNzc0NzkyMzcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: false,
  },
  {
    id: 'starter',
    name: 'Starter Plus',
    description: 'Multi-page website for small businesses and personal branding',
    price: 150000,
    features: ['Up to 3 Pages', 'Responsive Design', 'Contact Form (WhatsApp/Email)', 'Basic SEO Setup', '2x Revisions'],
    image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFsbCUyMGJ1c2luZXNzJTIwd2Vic2l0ZXxlbnwxfHx8fDE3NzQ3OTIzNzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: false,
  },
  {
    id: 'business',
    name: 'Business Pro',
    description: 'Perfect for corporate websites and professional services',
    price: 500000,
    features: ['5 Pages', 'Contact Form', 'Responsive Design', 'SEO Ready'],
    image: 'https://images.unsplash.com/photo-1502945015378-0e284ca1a5be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXNpbmVzcyUyMHdlYnNpdGUlMjB0ZW1wbGF0ZXxlbnwxfHx8fDE3NzQ3OTIzNzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: true,
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    description: 'Full-featured online store with shopping cart',
    price: 800000,
    features: ['Product Catalog', 'Shopping Cart', 'Payment Gateway', 'Order Management'],
    image: 'https://images.unsplash.com/photo-1688561807971-728cd39eb71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBvbmxpbmUlMjBzdG9yZXxlbnwxfHx8fDE3NzQ3OTIzNzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: true,
  },
  {
    id: 'portfolio',
    name: 'Creative Portfolio',
    description: 'Showcase your work with style and elegance',
    price: 400000,
    features: ['Gallery', 'Project Showcase', 'About Page', 'Contact Form'],
    image: 'https://images.unsplash.com/photo-1760071744047-5542cbfda184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0Zm9saW8lMjBjcmVhdGl2ZSUyMGRlc2lnbnxlbnwxfHx8fDE3NzQ3OTIzNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: false,
  },
  {
    id: 'restaurant',
    name: 'Restaurant & Cafe',
    description: 'Delicious design for food businesses',
    price: 600000,
    features: ['Menu Display', 'Reservation System', 'Gallery', 'Location Map'],
    image: 'https://images.unsplash.com/photo-1710732652617-264d6f860546?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZm9vZCUyMG1lbnV8ZW58MXx8fHwxNzc0NzkyMzcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: false,
  },
  {
    id: 'corporate',
    name: 'Corporate Elite',
    description: 'Premium template for large organizations',
    price: 900000,
    features: ['10+ Pages', 'Team Section', 'Blog', 'Multi-language Support'],
    image: 'https://images.unsplash.com/photo-1752170080668-fa46b5539cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBwcm9mZXNzaW9uYWwlMjBvZmZpY2V8ZW58MXx8fHwxNzc0Nzc3MzIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    popular: false,
  },
  {
    id: 'blog',
    name: 'Blog & News',
    description: 'Clean and minimal blog template',
    price: 350000,
    features: ['Blog Posts', 'Categories', 'Comments', 'Social Share'],
    image: 'https://images.unsplash.com/photo-1575424909972-82cf8c74e559?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9nJTIwbWluaW1hbCUyMGNsZWFufGVufDF8fHx8MTc3NDc5MjM3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    popular: false,
  },
];
