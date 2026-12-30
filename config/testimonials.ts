import type { Testimonial } from "@/config/types";

export const testimonialsSectionConfig = {
  seeMoreLabel: "View all",
};

/**
 * Friends' testimonies shown in the Community marquee and on /testimonials.
 *
 * `image` and `href` are optional — leave `image` unset to show the `avatar`
 * initials, or drop a portrait in `public/testimonial/` and set
 * `image: "/testimonial/<file>"`. Set `enabled: false` to hide an entry from
 * the homepage marquee.
 */
export const testimonialsConfig: Testimonial[] = [
  {
    id: "friend-1",
    name: "Ben Tshims",
    role: "CEO Techlay Hub",
    content: "Hirwa Rene is an exceptional web developer with a keen eye for detail and a passion for creating seamless user experiences.",
    avatar: "F1",
    image: "/testimonial/ben.jpeg",
    order: 1,
    enabled: true,
  },
  {
    id: "friend-2",
    name: "Emmanuel Kalombo",
    role: "CEO FibTech",
    content: "Rene is a talented web developer who consistently delivers high-quality work and is always willing to help others.",
    avatar: "F2",
    image: "/testimonial/emma.png",
    order: 2,
    enabled: true,
  },
  {
    id: "friend-3",
    name: "Solange Chishugi",
    role: "CEO Berakah Business",
    content: "Hkrene is a highly skilled web developer who consistently produces top-notch work and is a pleasure to collaborate with.",
    avatar: "F3",
    image: "/testimonial/solange.jpeg",
    order: 3,
    enabled: true,
  },
  {
    id: "friend-4",
    name: "Jessica O. Zabibu",
    role: "Web Developer",
    content: "Hirwa Rene is a dedicated web developer who brings creativity and technical expertise to every project.",
    avatar: "F4",
    image: "/testimonial/zabibu.jpeg",
    order: 4,
    enabled: true,
  },
  {
    id: "friend-5",
    name: "Jay Baviudi",
    role: "Digital Marketing Specialist",
    content: "Rene is a talented digital marketing specialist who consistently delivers results and is always willing to help others.",
    avatar: "F5",
    image: "/testimonial/jay.jpeg",
    order: 5,
    enabled: true,
  },
  {
    id: "friend-6",
    name: "Gedeon Lalemi",
    role: "Bussiness Developer | Blockchain & Crypto expert",
    content: "Hkrene is a highly skilled business developer with expertise in blockchain and cryptocurrency, consistently delivering innovative solutions.",
    avatar: "F6",
    image: "/testimonial/gedeon.jpeg",
    order: 6,
    enabled: true,
  },
];

/** Every testimonial in authored order. Used by the /testimonials page. */
export function getAllTestimonials(): Testimonial[] {
  return [...testimonialsConfig].sort((a, b) => a.order - b.order);
}

/** Only the published ones. Used by the home page marquee. */
export function getEnabledTestimonials(): Testimonial[] {
  return getAllTestimonials().filter((item) => item.enabled !== false);
}
