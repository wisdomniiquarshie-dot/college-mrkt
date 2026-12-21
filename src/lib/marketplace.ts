export const CATEGORIES = [
  "Electronics",
  "Fashion",
  "Hostel Gear",
  "Textbooks",
  "Textbooks and Academic Materials",
  "Food and Drinks",
  "Beauty and Personal Care",
  "Accessories",
  "Furniture",
  "Services",
  "Accommodation",
  "Other",
] as const;

export type SpecificationField = {
  key: string;
  label: string;
  required?: boolean;
  type?: "text" | "textarea" | "number" | "select";
  options?: readonly string[];
  placeholder?: string;
};

export type SubcategoryDefinition = {
  name: string;
  fields: SpecificationField[];
};

export type CategorySubcategories = Record<string, readonly SubcategoryDefinition[]>;

export const CATEGORY_SUBCATEGORIES: CategorySubcategories = {
  Electronics: [
    { name: "Phones", fields: [
      { key: "brand", label: "Brand", required: true, placeholder: "e.g. Samsung" },
      { key: "model", label: "Model", required: true, placeholder: "e.g. Galaxy A54" },
      { key: "generation", label: "Generation" },
      { key: "operating_system", label: "Operating system", type: "select", options: ["Android", "iOS", "HarmonyOS", "Other"] },
      { key: "os_version", label: "OS version" },
      { key: "storage", label: "Storage", placeholder: "e.g. 128 GB" },
      { key: "ram", label: "RAM", placeholder: "e.g. 8 GB" },
      { key: "condition", label: "Condition", required: true, type: "select", options: ["New", "Like New", "Fair", "Refurbished"] },
    ] },
    { name: "Laptops", fields: [
      { key: "brand", label: "Brand", required: true },
      { key: "model", label: "Model", required: true },
      { key: "generation", label: "Generation" },
      { key: "processor", label: "Processor", required: true },
      { key: "ram", label: "RAM", required: true },
      { key: "storage_capacity", label: "Storage capacity", required: true },
      { key: "storage_type", label: "Storage type", type: "select", options: ["HDD", "SSD", "SSD + HDD"] },
      { key: "operating_system", label: "Operating system", type: "select", options: ["Windows", "macOS", "Linux", "ChromeOS", "Other"] },
      { key: "os_version", label: "OS version" },
      { key: "condition", label: "Condition", required: true, type: "select", options: ["New", "Like New", "Fair", "Refurbished"] },
    ] },
    { name: "Pendrives", fields: [
      { key: "brand", label: "Brand", required: true },
      { key: "storage_capacity", label: "Storage capacity", required: true, placeholder: "e.g. 64 GB" },
      { key: "usb_interface", label: "USB interface", type: "select", options: ["USB 2.0", "USB 3.0", "USB-C", "Dual USB"] },
      { key: "condition", label: "Condition", required: true, type: "select", options: ["New", "Like New", "Fair", "Refurbished"] },
    ] },
    { name: "Hard Drives / SSDs", fields: [
      { key: "brand", label: "Brand", required: true },
      { key: "storage_capacity", label: "Storage capacity", required: true },
      { key: "drive_type", label: "Drive type", required: true, type: "select", options: ["HDD", "SSD", "External HDD", "External SSD"] },
      { key: "interface", label: "Interface", type: "select", options: ["SATA", "NVMe", "USB 3.0", "USB-C", "Thunderbolt"] },
      { key: "condition", label: "Condition", required: true, type: "select", options: ["New", "Like New", "Fair", "Refurbished"] },
    ] },
    { name: "Tablets", fields: [
      { key: "brand", label: "Brand", required: true },
      { key: "model", label: "Model", required: true },
      { key: "operating_system", label: "Operating system", type: "select", options: ["Android", "iOS", "HarmonyOS", "Windows", "Other"] },
      { key: "os_version", label: "OS version" },
      { key: "storage", label: "Storage", required: true },
      { key: "ram", label: "RAM" },
      { key: "condition", label: "Condition", required: true, type: "select", options: ["New", "Like New", "Fair", "Refurbished"] },
    ] },
    { name: "Accessories", fields: [
      { key: "accessory_type", label: "Accessory type", required: true },
      { key: "brand", label: "Brand" },
      { key: "compatible_devices", label: "Compatible devices", required: true },
      { key: "condition", label: "Condition", required: true, type: "select", options: ["New", "Like New", "Fair", "Refurbished"] },
    ] },
  ],
  Fashion: [
    ...["Men's Clothing", "Women's Clothing", "Shoes", "Bags", "Watches", "Accessories"].map((name) => ({
      name,
      fields: [
        { key: "brand", label: "Brand", required: false },
        { key: "size", label: "Size", required: true },
        { key: "colour", label: "Colour", required: true },
        { key: "material", label: "Material" },
        { key: "intended_wearer", label: "Intended wearer", type: "select", options: ["Men", "Women", "Unisex", "Children"] },
        { key: "condition", label: "Condition", required: true, type: "select", options: ["New", "Like New", "Fair", "Refurbished"] },
      ] as SpecificationField[],
    })),
  ],
  "Textbooks": [
    ...["Engineering", "Computer Science / IT", "Business", "General Studies", "Past Questions", "Study Notes"].map((name) => ({
      name,
      fields: [
        { key: "title", label: "Title", required: true },
        { key: "author", label: "Author" },
        { key: "edition", label: "Edition" },
        { key: "course_code", label: "Course code" },
        { key: "programme", label: "Programme" },
        { key: "academic_level", label: "Academic level", type: "select", options: ["Level 100", "Level 200", "Level 300", "Level 400", "Postgraduate"] },
        { key: "condition", label: "Condition", required: true, type: "select", options: ["New", "Like New", "Fair", "Refurbished"] },
        { key: "format", label: "Format", required: true, type: "select", options: ["Paperback", "Hardback", "Digital", "Photocopy", "Handwritten"] },
      ] as SpecificationField[],
    })),
  ],
  "Textbooks and Academic Materials": [
    ...["Engineering", "Computer Science / IT", "Business", "General Studies", "Past Questions", "Study Notes"].map((name) => ({
      name,
      fields: [
        { key: "title", label: "Title", required: true },
        { key: "author", label: "Author" },
        { key: "edition", label: "Edition" },
        { key: "course_code", label: "Course code" },
        { key: "programme", label: "Programme" },
        { key: "academic_level", label: "Academic level", type: "select", options: ["Level 100", "Level 200", "Level 300", "Level 400", "Postgraduate"] },
        { key: "condition", label: "Condition", required: true, type: "select", options: ["New", "Like New", "Fair", "Refurbished"] },
        { key: "format", label: "Format", required: true, type: "select", options: ["Paperback", "Hardback", "Digital", "Photocopy", "Handwritten"] },
      ] as SpecificationField[],
    })),
  ],
  "Hostel Gear": [
    ...["Furniture", "Appliances", "Kitchen Equipment", "Bedding", "Cleaning Items", "Storage"].map((name) => ({
      name,
      fields: [
        { key: "product_name", label: "Product name", required: true },
        { key: "brand", label: "Brand" },
        { key: "dimensions", label: "Dimensions" },
        { key: "colour", label: "Colour" },
        { key: "condition", label: "Condition", required: true, type: "select", options: ["New", "Like New", "Fair", "Refurbished"] },
        { key: "availability", label: "Availability", required: true, type: "select", options: ["Available", "In Stock", "Made to Order", "Unavailable"] },
      ] as SpecificationField[],
    })),
  ],
  "Food and Drinks": [
    ...["Local Meals", "Snacks", "Drinks", "Fast Food", "Breakfast", "Desserts"].map((name) => ({
      name,
      fields: [
        { key: "product_name", label: "Product name", required: true },
        { key: "portion_size", label: "Portion size", required: true },
        { key: "vendor", label: "Vendor", required: true },
        { key: "pickup_location", label: "Pickup location", required: true },
        { key: "availability", label: "Availability", required: true, type: "select", options: ["Available", "Pre-order", "Out of Stock"] },
        { key: "ingredients", label: "Ingredients / allergens" },
      ] as SpecificationField[],
    })),
  ],
  Services: [
    ...["Graphic Design", "Photography", "Tutoring", "Printing", "Technology and Computer Repairs", "Beauty Services"].map((name) => ({
      name,
      fields: [
        { key: "service_name", label: "Service name", required: true },
        { key: "provider", label: "Provider", required: true },
        { key: "description", label: "Service description", required: true, type: "textarea" },
        { key: "pricing", label: "Pricing", required: true },
        { key: "location", label: "Location", required: true },
        { key: "contact_information", label: "Contact information", required: true },
        { key: "availability", label: "Availability", required: true, type: "select", options: ["Available", "By Appointment", "Weekdays", "Weekends", "Unavailable"] },
      ] as SpecificationField[],
    })),
  ],
};

export const CONDITIONS = ["New", "Like New", "Fair", "Refurbished"] as const;

export type Category = (typeof CATEGORIES)[number];
export type ItemCondition = (typeof CONDITIONS)[number];

export const CONDITION_DISPLAY: Record<string, { label: string; description: string }> = {
  New: { label: "Brand New", description: "Unused, still in box/packaging" },
  "Like New": { label: "Slightly Used", description: "Barely used, no visible flaws" },
  Fair: { label: "Used - Good", description: "Normal signs of use, works properly" },
  Refurbished: { label: "Repaired / Refurbished", description: "Previously fixed or restored to working order" },
};

export function getConditionLabel(condition: string) {
  return CONDITION_DISPLAY[condition]?.label ?? condition;
}

export function getConditionDescription(condition: string) {
  return CONDITION_DISPLAY[condition]?.description ?? "";
}

export function getConditionOptionLabel(condition: string) {
  const display = CONDITION_DISPLAY[condition];
  return display ? `${display.label} — ${display.description}` : condition;
}

export function validateCategorySpecifications(
  category: string,
  subcategory: string,
  specifications: Record<string, string>,
): string | null {
  const subcategories = CATEGORY_SUBCATEGORIES[category] ?? [];
  const definition = subcategories.find((item) => item.name === subcategory);

  if (subcategories.length > 0 && !definition) {
    return "Choose a subcategory for the selected category.";
  }

  for (const field of definition?.fields ?? []) {
    const value = specifications[field.key]?.trim() ?? "";
    if (field.required && !value) return `${field.label} is required.`;
    if (field.type === "select" && value && !field.options?.includes(value)) {
      return `Choose a valid ${field.label.toLowerCase()}.`;
    }
  }

  return null;
}
export const ACCOUNT_TYPES = [
  { value: "student_seller", label: "Average student" },
  { value: "student_business", label: "Student business owner" },
  { value: "campus_business", label: "Business around campus" },
  { value: "accommodation_advertiser", label: "Accommodation advertiser" },
  { value: "regular_advertiser", label: "Regular advertiser" },
] as const;

export type AccountType = (typeof ACCOUNT_TYPES)[number]["value"];

export const ADMIN_ROLES = ["admin", "moderator"] as const;
export type SellerRole = (typeof ADMIN_ROLES)[number] | "student";

export type PlanDefinition = {
  key: AccountType;
  name: string;
  price: number;
  listingLimit: number;
  description: string;
  details: string[];
  minProposedPrice: number | null;
  maxProposedPrice: number | null;
  billingPeriod: string;
  promotionDurationDays: number;
  aiGenerationLimit: number;
  effectiveStart: string | null;
  effectiveEnd: string | null;
  isActive: boolean;
  promotionAvailable: boolean;
  availableForPurchase: boolean;
};

export const FREE_PLAN_KEYS: readonly AccountType[] = [
  "student_seller",
  "student_business",
  "campus_business",
];

export function isFreePlanKey(key: AccountType): boolean {
  return FREE_PLAN_KEYS.includes(key);
}

export type PaymentVerificationStatus = "pending" | "verified" | "rejected";

export type MarketplacePlan = {
  id: string;
  plan_key: AccountType;
  plan_name: string;
  description: string | null;
  price_ghs: number;
  min_proposed_price: number | null;
  max_proposed_price: number | null;
  billing_period: string;
  listing_limit: number;
  promotion_duration_days: number;
  benefits: string[];
  ai_generation_limit: number;
  effective_start: string | null;
  effective_end: string | null;
  subscription_status: "active" | "inactive";
  promotion_available: boolean;
  available_for_purchase: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type PlanSubscription = {
  id: string;
  payment_request_id: string | null;
  user_id: string;
  plan_key: AccountType;
  plan_name: string;
  price_ghs: number;
  billing_period: string;
  listing_limit: number;
  promotion_duration_days: number;
  benefits: string[];
  ai_generation_limit: number;
  promotion_available: boolean;
  starts_at: string;
  expires_at: string;
  status: "pending" | "active" | "expired" | "cancelled";
  change_reason: string | null;
  created_at: string;
  updated_at: string;
};

export type PaymentRequest = {
  id: string;
  user_id: string;
  plan_key: string;
  plan_name: string;
  amount_ghs: number;
  payment_method: string;
  payment_reference: string | null;
  payment_date: string | null;
  plan_snapshot: Record<string, unknown>;
  verification_status: PaymentVerificationStatus;
  verified_by: string | null;
  service_start_date: string | null;
  service_end_date: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type MarketplacePaymentSettings = {
  id: boolean;
  network: string;
  recipient_name: string;
  recipient_number: string;
  instructions: string;
  updated_at: string;
};

export const PLAN_DEFINITIONS: PlanDefinition[] = [
  {
    key: "student_seller",
    name: "Student Seller",
    price: 0,
    listingLimit: 5,
    description: "Basic student marketplace access for personal selling.",
    details: ["5 active listings", "Personal seller profile", "WhatsApp and phone contact", "Basic listing management"],
    minProposedPrice: null,
    maxProposedPrice: null,
    billingPeriod: "monthly",
    promotionDurationDays: 0,
    aiGenerationLimit: 0,
    effectiveStart: null,
    effectiveEnd: null,
    isActive: true,
    promotionAvailable: false,
    availableForPurchase: true,
  },
  {
    key: "student_business",
    name: "Student Business",
    price: 0,
    listingLimit: 20,
    description: "For student-run businesses and side hustles near campus.",
    details: ["20 active listings", "Business profile", "WhatsApp + phone contact", "Optional featured promos"],
    minProposedPrice: null,
    maxProposedPrice: null,
    billingPeriod: "monthly",
    promotionDurationDays: 7,
    aiGenerationLimit: 10,
    effectiveStart: null,
    effectiveEnd: null,
    isActive: true,
    promotionAvailable: true,
    availableForPurchase: true,
  },
  {
    key: "campus_business",
    name: "Business Plus",
    price: 0,
    listingLimit: 50,
    description: "For larger campus-area businesses and retail operators.",
    details: ["50 active listings", "Enhanced profile", "Priority promotional options", "Better visibility tools"],
    minProposedPrice: null,
    maxProposedPrice: null,
    billingPeriod: "monthly",
    promotionDurationDays: 14,
    aiGenerationLimit: 30,
    effectiveStart: null,
    effectiveEnd: null,
    isActive: true,
    promotionAvailable: true,
    availableForPurchase: true,
  },
  {
    key: "accommodation_advertiser",
    name: "Accommodation Advertiser",
    price: 0,
    listingLimit: 20,
    description: "For hostel and accommodation listings around ATU.",
    details: ["Accommodation listings", "Location details", "Hostel promotion support", "Basic business exposure"],
    minProposedPrice: null,
    maxProposedPrice: null,
    billingPeriod: "monthly",
    promotionDurationDays: 7,
    aiGenerationLimit: 5,
    effectiveStart: null,
    effectiveEnd: null,
    isActive: true,
    promotionAvailable: true,
    availableForPurchase: true,
  },
  {
    key: "regular_advertiser",
    name: "Regular Advertiser",
    price: 50,
    listingLimit: 10,
    description: "For general campus advertising and promotions.",
    details: ["Advertiser profile", "Promotional visibility", "Custom campaign support", "Managed package options"],
    minProposedPrice: null,
    maxProposedPrice: null,
    billingPeriod: "monthly",
    promotionDurationDays: 30,
    aiGenerationLimit: 20,
    effectiveStart: null,
    effectiveEnd: null,
    isActive: true,
    promotionAvailable: true,
    availableForPurchase: true,
  },
];

export function toPlanDefinition(plan: MarketplacePlan): PlanDefinition {
  return {
    key: plan.plan_key,
    name: plan.plan_name,
    price: Number(plan.price_ghs),
    listingLimit: plan.listing_limit,
    description: plan.description ?? "",
    details: plan.benefits,
    minProposedPrice: plan.min_proposed_price === null ? null : Number(plan.min_proposed_price),
    maxProposedPrice: plan.max_proposed_price === null ? null : Number(plan.max_proposed_price),
    billingPeriod: plan.billing_period,
    promotionDurationDays: plan.promotion_duration_days,
    aiGenerationLimit: plan.ai_generation_limit,
    effectiveStart: plan.effective_start,
    effectiveEnd: plan.effective_end,
    isActive: plan.is_active && plan.subscription_status === "active",
    promotionAvailable: plan.promotion_available,
    availableForPurchase: plan.available_for_purchase,
  };
}

export function getPlanDefinition(
  accountType: string | null | undefined,
  plans: PlanDefinition[] = PLAN_DEFINITIONS,
): PlanDefinition {
  const normalizedAccountType = (accountType ?? "student_seller") as AccountType;
  return plans.find((plan) => plan.key === normalizedAccountType) ?? plans[0] ?? PLAN_DEFINITIONS[0];
}

export function getListingLimit(accountType: string | null | undefined, plans?: PlanDefinition[]) {
  return getPlanDefinition(accountType, plans).listingLimit;
}

export function getListingLimitNotice(
  accountType: string | null | undefined,
  currentCount: number,
  plans?: PlanDefinition[],
) {
  const plan = getPlanDefinition(accountType, plans);
  const remaining = Math.max(plan.listingLimit - currentCount, 0);
  return `You have used ${currentCount} of ${plan.listingLimit} active listings. ${remaining === 0 ? "Mark an item as sold or remove a listing before posting another." : `You can post ${remaining} more active listing${remaining === 1 ? "" : "s"}.`}`;
}

export type Listing = {
  id: string;
  seller_id: string;
  title: string;
  category: string;
  price: number;
  condition: string;
  description: string;
  image_urls: string[];
  created_at: string;
  updated_at?: string;
  status?: string;
  is_available?: boolean;
  accommodation_type?: "hostel" | "apartment" | "self_contained" | "single_room" | "shared_room" | "other" | null;
  town?: string | null;
  property_address?: string | null;
  advance_payment_months?: number | null;
  available_rooms?: number | null;
  amenities?: string[];
  accommodation_status?: "available" | "paused" | "unavailable" | "rented";
  accommodation_contact_phone?: string | null;
  subcategory?: string | null;
  specifications?: Record<string, string | number | boolean | null>;
};

export type AccommodationAdvertiserApplication = {
  id: string;
  user_id: string;
  applicant_name: string;
  applicant_role: "hostel_owner" | "landlord" | "property_manager" | "authorised_agent";
  phone_number: string;
  whatsapp_number: string;
  business_name: string;
  town: string;
  property_address: string;
  description: string;
  authorization_confirmed: boolean;
  status: "pending" | "approved" | "rejected" | "suspended";
  admin_notes: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
};

export type SellerProfile = {
  id: string;
  full_name: string;
  campus_area: string | null;
  whatsapp_number: string;
  account_type: AccountType;
  role: SellerRole;
  is_contact_public: boolean;
};

export type PublicSellerProfile = Omit<SellerProfile, "account_type" | "is_contact_public" | "role">;

export type ListingWithSeller = Listing & { seller: PublicSellerProfile | null };

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(price);
}

export function formatWhatsAppNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("233")) return digits;
  if (digits.startsWith("0")) return `233${digits.replace(/^0+/, "")}`;
  if (digits.length === 9) return `233${digits}`;
  return null;
}

export function getWhatsAppUrl(phone: string, message: string) {
  const number = formatWhatsAppNumber(phone);
  return number
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : null;
}

