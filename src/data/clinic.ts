import { Sparkles, Scissors, Zap, Flower2, Activity, Droplet, ShieldCheck, Stethoscope, HeartPulse, Crown } from "lucide-react";
import svcLaser from "@/assets/svc-laser.png";
import svcAntiAgeing from "@/assets/svc-antiageing.png";
import svcBridal from "@/assets/svc-bridal.png";
import svcHair from "@/assets/svc-hair.png";
import procPrp from "@/assets/proc-prp.png";
import procBotox from "@/assets/proc-botox.png";
import procDermapen from "@/assets/proc-dermapen.png";
import procAcne from "@/assets/proc-acne.png";

export const tagline = "Science Meets Aesthetic Beauty";
export const googleBusinessLink = "https://share.google/9ouaX9Y66PbcQL9Fw";

export type Location = {
  id: string;
  name: string;
  area: string;
  address: string;
  phone: string;
  mapEmbed: string;
  mapLink: string;
  reviewLink: string;
};

export const locations: Location[] = [
  {
    id: "besa",
    name: "La Aesthetique",
    area: "Besa, Nagpur",
    address: "La Aesthetique – Skin Hair & Laser Clinic, Besa, Nagpur, Maharashtra",
    phone: "8459323304",
    mapEmbed: "https://www.google.com/maps?q=La+Aesthetique+Skin+Hair+Laser+Clinic+Besa+Nagpur&output=embed",
    mapLink: "https://goo.gl/maps/bqBFAarZjgsyBjUBA?g_st=aw",
    reviewLink: "https://goo.gl/maps/bqBFAarZjgsyBjUBA?g_st=aw",
  },
  {
    id: "ramdaspeth",
    name: "Dermatiqua",
    area: "Ramdaspeth, Nagpur",
    address: "Dermatiqua – Skin Hair & Laser Clinic, Ramdaspeth, Nagpur, Maharashtra",
    phone: "8459323304",
    mapEmbed: "https://www.google.com/maps?q=Dermatiqua+Ramdaspeth+Nagpur&output=embed",
    mapLink: "https://share.google/9ouaX9Y66PbcQL9Fw",
    reviewLink: "https://share.google/9ouaX9Y66PbcQL9Fw",
  },
];

export type Treatment = { name: string; desc?: string };
export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  image?: string;
  icon: any;
  
  treatments: Treatment[];
  cta: string;
};

const serviceImages: Record<string, string> = {
  "clinical-dermatology": "https://images.unsplash.com/photo-1579165466991-467135ad3110?w=1200&q=80",
  "skin": "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1200&q=80",
  "hair": svcHair,
  "laser": svcLaser,
  "anti-ageing": svcAntiAgeing,
  "bridal-package": svcBridal,
};

const baseServices: Service[] = [
  {
    slug: "clinical-dermatology",
    title: "Clinical Dermatology",
    short: "Diagnosis and treatment of all skin diseases including fungal infections, psoriasis, vitiligo, eczema, allergies, autoimmune skin conditions and advanced therapies.",
    intro: "Evidence-based medical dermatology for chronic, infectious and immune-related skin conditions.",
    icon: Stethoscope,
    cta: "Explore Clinical Dermatology",
    treatments: [
      { name: "Fungal Infections", desc: "Diagnosis and treatment of ringworm, candidiasis and resistant fungal infections." },
      { name: "Psoriasis Management", desc: "Comprehensive care including topical, systemic and biologic therapies." },
      { name: "Vitiligo Treatment", desc: "Phototherapy, topical and advanced surgical options for repigmentation." },
      { name: "Eczema & Allergies", desc: "Patch testing and personalised plans for atopic dermatitis and skin allergies." },
      { name: "Acne & Rosacea", desc: "Medical management of inflammatory acne, cystic acne and rosacea." },
      { name: "Autoimmune Skin Disorders", desc: "Care for lichen planus, pemphigus, lupus and connective tissue disorders." },
      { name: "Bacterial & Viral Infections", desc: "Treatment of impetigo, herpes, warts and molluscum contagiosum." },
      { name: "Advanced Therapies", desc: "Biologics, immunomodulators and phototherapy for resistant skin diseases." },
    ],
  },
  {
    slug: "skin",
    title: "Skin Treatments",
    short: "Comprehensive treatments for acne, pigmentation, scars, infections, allergies, skin rejuvenation, and chronic skin disorders using modern dermatology techniques.",
    intro: "Personalised dermatology solutions for every skin type and concern.",
    icon: Sparkles,
    cta: "Explore Skin Treatments",
    treatments: [
      { name: "Acne Scar Treatment", desc: "Targeted procedures to reduce acne scars and improve skin texture." },
      { name: "Chemical Peels", desc: "Exfoliating treatments to brighten skin tone and texture." },
      { name: "Pigmentation Reduction", desc: "Treatments for melasma, dark spots, and uneven skin tone." },
      { name: "Hydra Facial", desc: "Deep cleansing and hydration for glowing, refreshed skin." },
      { name: "Wart & Skin Tag Removal", desc: "Safe, in-clinic removal of warts and skin tags." },
      { name: "Cryotherapy", desc: "Freezing therapy for warts, skin tags, and select lesions." },
      { name: "Dermoscopy & Onychoscopy", desc: "Advanced diagnostics for skin and nail examination." },
      { name: "Intralesional Injections", desc: "Precision treatment for specific skin conditions." },
      { name: "Microdermabrasion", desc: "Gentle exfoliation for smoother, fresher-looking skin." },
    ],
  },
  {
    slug: "hair",
    title: "Hair Treatments",
    short: "Advanced hair restoration and scalp treatments for hair fall, thinning hair, baldness, dandruff, and scalp health improvement.",
    intro: "Modern restoration therapies for healthier, fuller hair.",
    icon: Scissors,
    cta: "Explore Hair Treatments",
    treatments: [
      { name: "PRP Therapy", desc: "Platelet-rich plasma to stimulate natural hair growth." },
      { name: "GFC Mesotherapy", desc: "Growth factor concentrate therapy for hair density." },
      { name: "Stem Cell Therapy", desc: "Advanced regenerative treatment for hair restoration." },
      { name: "Hair Threads", desc: "Thread-based stimulation for follicle health." },
      { name: "Derma Roller", desc: "Microneedling for scalp stimulation and hair growth." },
      { name: "Derma Pen", desc: "Precision microneedling for hair regrowth therapy." },
      { name: "Trichoscopy", desc: "Digital scalp and hair analysis for accurate diagnosis." },
      { name: "Laser Cap Therapy", desc: "Low-level laser therapy for hair density." },
    ],
  },
  {
    slug: "laser",
    title: "Laser Treatments",
    short: "State-of-the-art laser procedures for skin rejuvenation, permanent hair reduction, tattoo removal, pigmentation correction, and scar treatments.",
    intro: "Precision laser technology for visible, lasting results.",
    icon: Zap,
    cta: "Explore Laser Treatments",
    treatments: [
      { name: "Permanent Hair Removal", desc: "Long-lasting laser hair reduction for all body areas." },
      { name: "Tattoo Removal", desc: "Safe laser removal of unwanted tattoos." },
      { name: "Laser Facial", desc: "Brightening laser facial for radiant skin." },
      { name: "Pigmentation Removal", desc: "Targeted laser treatment for pigmentation and dark spots." },
      { name: "Scar Reduction", desc: "Laser procedures to minimise scars and irregularities." },
      { name: "Stretch Marks Reduction", desc: "Advanced treatments to reduce stretch marks." },
      { name: "Skin Rejuvenation", desc: "Laser therapy for youthful, radiant skin." },
    ],
  },
  {
    slug: "anti-ageing",
    title: "Anti-Ageing Treatments",
    short: "Advanced anti-ageing procedures to restore youthful skin, improve elasticity, reduce wrinkles, and enhance facial contours.",
    intro: "Restore youthful, healthy-looking skin with modern anti-ageing procedures.",
    icon: Flower2,
    cta: "Explore Anti-Ageing Treatments",
    treatments: [
      { name: "Botox", desc: "Reduces fine lines and wrinkles for a smoother appearance." },
      { name: "Dermal Fillers", desc: "Restores volume and enhances facial contours." },
      { name: "Skin Boosters", desc: "Hydrating injectables for radiant, plump skin." },
      { name: "Skin Glow Therapy", desc: "Treatments for luminous, glowing complexion." },
      { name: "Thread Lift Treatments", desc: "Non-surgical lifting and tightening using threads." },
    ],
  },
  {
    slug: "bridal-package",
    title: "Bridal Package",
    short: "Customised pre-bridal and groom skin, hair and glow programs designed to make you camera-ready for your big day.",
    intro: "A complete pre-wedding journey for radiant skin, healthy hair and head-to-toe glow.",
    icon: Crown,
    cta: "Explore Bridal Package",
    treatments: [
      { name: "Pre-Bridal Skin Glow", desc: "Customised facials, peels and skin boosters for a luminous complexion." },
      { name: "Tan & Pigmentation Removal", desc: "Targeted treatments for even, bright skin tone before the wedding." },
      { name: "Hydra Facial Series", desc: "Multi-session hydration and deep cleansing for radiant skin." },
      { name: "Underarm & Body Polishing", desc: "Brightening treatments for underarms, neck, back and feet." },
      { name: "Laser Hair Reduction", desc: "Long-term smooth, hair-free skin for full body or selected areas." },
      { name: "Anti-Acne & Scar Care", desc: "Medical plans to clear active acne and reduce scars before the big day." },
      { name: "Hair Spa & PRP", desc: "Scalp care, hair density and shine boosters for bride and groom." },
      { name: "Groom Grooming Package", desc: "Tailored skin and hair plans for the groom's wedding-ready look." },
    ],
  },
];

export const services: Service[] = baseServices.map(s => ({ ...s, image: serviceImages[s.slug] }));

export const whyChoose = [
  { icon: Stethoscope, title: "Experienced Dermatologist", desc: "Treatments led by qualified skin and aesthetic specialist Dr. Pradnya Asutkar." },
  { icon: Zap, title: "Modern Technology", desc: "Advanced laser and dermatology equipment for precise, effective procedures." },
  { icon: Sparkles, title: "Personalized Care", desc: "Customized treatment plans designed for your skin and hair concerns." },
  { icon: ShieldCheck, title: "Hygienic Environment", desc: "Safe, sanitized, and patient-friendly clinical setup." },
  { icon: Activity, title: "Result-Oriented", desc: "Evidence-based procedures focused on visible, long-lasting results." },
  { icon: Droplet, title: "Transparent Consultation", desc: "Honest recommendations and clear treatment guidance." },
];

export const processSteps = [
  { step: "01", title: "Consultation", desc: "Detailed skin/hair analysis and understanding patient concerns." },
  { step: "02", title: "Diagnosis", desc: "Scientific assessment using dermatology tools and examination." },
  { step: "03", title: "Personalized Plan", desc: "Customized procedures and skincare recommendations." },
  { step: "04", title: "Treatment", desc: "Safe and effective treatment execution." },
  { step: "05", title: "Follow-Up", desc: "Continuous monitoring and aftercare guidance." },
];

export const testimonials = [
  { name: "Priya S.", role: "Acne Treatment", text: "My acne completely cleared after a few sessions. Dr. Pradnya is very knowledgeable and caring." },
  { name: "Anjali M.", role: "PRP Therapy", text: "Hair fall has reduced significantly. The clinic is hygienic and the staff is wonderful." },
  { name: "Rohit K.", role: "Laser Hair Removal", text: "Painless sessions with great results. Highly recommend Dermatiqua." },
  { name: "Neha P.", role: "Anti-Ageing", text: "My skin looks naturally younger. The treatment plan was perfectly tailored to me." },
];

export type VideoTestimonial = {
  name: string;
  treatment: string;
  videoUrl: string;
  thumbnail: string;
};

export const videoTestimonials: VideoTestimonial[] = [
  {
    name: "Happy Patient",
    treatment: "Skin & Hair Transformation",
    videoUrl: "https://www.youtube.com/embed/3jxkaCK2OT4",
    thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
  },
  {
    name: "Verified Client",
    treatment: "Laser Treatment Journey",
    videoUrl: "https://www.youtube.com/embed/3jxkaCK2OT4",
    thumbnail: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&q=80",
  },
  {
    name: "Real Story",
    treatment: "Anti-Ageing & Glow",
    videoUrl: "https://www.youtube.com/embed/3jxkaCK2OT4",
    thumbnail: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80",
  },
];

export type ProcedurePhoto = { title: string; desc: string; image: string };

export const procedureGallery: ProcedurePhoto[] = [
  {
    title: "PRP & GFC Hair Therapy",
    desc: "Patient's own growth factors injected into the scalp to stimulate follicles, reduce hair fall and boost density.",
    image: procPrp,
  },
  {
    title: "Botox & Fillers",
    desc: "Precision injections to smooth fine lines, restore volume and contour the face with natural-looking results.",
    image: procBotox,
  },
  {
    title: "Microneedling / Derma Pen",
    desc: "Controlled micro-injuries trigger collagen remodeling — proven for acne scars, large pores and skin texture.",
    image: procDermapen,
  },
  {
    title: "Acne & Pigmentation Care",
    desc: "Personalised medical and procedural plans to clear active acne, post-acne marks and stubborn pigmentation.",
    image: procAcne,
  },
  {
    title: "Laser Treatments",
    desc: "Advanced FDA-approved lasers for permanent hair reduction, pigmentation, scars and skin rejuvenation.",
    image: svcLaser,
  },
  {
    title: "Anti-Ageing Treatments",
    desc: "Skin boosters, glow therapies and rejuvenation protocols for firmer, younger-looking skin.",
    image: svcAntiAgeing,
  },
];

export const faqs = [
  { q: "Are the treatments safe?", a: "Yes, all treatments are performed by qualified medical professionals using FDA-approved technology and proven techniques." },
  { q: "How long do results last?", a: "Results vary by treatment and individual. Many treatments offer long-lasting effects with proper aftercare and maintenance sessions." },
  { q: "How many sessions will I need?", a: "The number of sessions depends on your skin condition, treatment type, and desired results." },
  { q: "Is there downtime after treatment?", a: "Most treatments involve minimal downtime, though some procedures may require short recovery periods." },
  { q: "Do you provide treatments for both men and women?", a: "Yes, we provide skin, hair, and aesthetic treatments for both men and women." },
];
