import type { Alpine } from "alpinejs";

export interface ReviewItem {
  text: string;
  name: string;
  image: string;
}

interface ReviewSwitcherState {
  reviews: ReviewItem[];
  activeIndex: number;
  swapping: boolean;
  readonly current: ReviewItem;
  select(index: number): void;
}

interface FooterSignupState {
  contact: string;
  feedback: string;
  state: "" | "error" | "success";
  submit(): void;
}

interface BookingFormState {
  plan: string;
  mentorId: string;
  name: string;
  contact: string;
  error: string;
  submitted: boolean;
  summary: string;
  init(): void;
  prefill(planKey?: string, mentorKey?: string): void;
  submitBooking(planLabel: string, mentorLabel: string): void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,}$/;

function isValidContact(value: string): boolean {
  return EMAIL_RE.test(value) || PHONE_RE.test(value);
}

export default (Alpine: Alpine) => {
  Alpine.data(
    "reviewSwitcher",
    (reviews: ReviewItem[]): ReviewSwitcherState => ({
      reviews,
      activeIndex: 0,
      swapping: false,
      get current(): ReviewItem {
        return this.reviews[this.activeIndex] ?? this.reviews[0];
      },
      select(index: number) {
        if (index === this.activeIndex || index < 0 || index >= this.reviews.length) {
          return;
        }
        this.swapping = true;
        window.setTimeout(() => {
          this.activeIndex = index;
          this.swapping = false;
        }, 150);
      },
    })
  );

  Alpine.data(
    "footerSignup",
    (): FooterSignupState => ({
      contact: "",
      feedback: "",
      state: "",
      submit() {
        const val = this.contact.trim();
        if (!val || !isValidContact(val)) {
          this.feedback = "Please enter a valid email address or phone number.";
          this.state = "error";
          return;
        }
        this.feedback =
          "Request received. Your future boss will contact you within 24 hours with your 25% introductory discount.";
        this.state = "success";
        this.contact = "";
      },
    })
  );

  Alpine.data(
    "bookingForm",
    (): BookingFormState => ({
      plan: "free-job",
      mentorId: "any",
      name: "",
      contact: "",
      error: "",
      submitted: false,
      summary: "",

      init() {
        if (document.documentElement.dataset.familiaBookingFormBound === "1") return;
        document.documentElement.dataset.familiaBookingFormBound = "1";

        window.addEventListener("familia:prefill-booking", (event: Event) => {
          const custom = event as CustomEvent<{ plan?: string; mentorId?: string }>;
          this.prefill(custom.detail?.plan ?? "free-job", custom.detail?.mentorId ?? "any");
        });
      },

      prefill(planKey = "free-job", mentorKey = "any") {
        this.submitted = false;
        this.error = "";
        this.plan = planKey;
        this.mentorId = mentorKey;
      },

      submitBooking(planLabel: string, mentorLabel: string) {
        const cleanName = this.name.trim();
        const cleanContact = this.contact.trim();

        if (cleanName.length < 2) {
          this.error = "Please enter your name or alias.";
          return;
        }
        if (!isValidContact(cleanContact)) {
          this.error = "Please provide a valid email address or WhatsApp number.";
          return;
        }

        this.error = "";
        this.summary = `${cleanName}, your request for ${planLabel} (${mentorLabel}) has been logged. We will contact you at ${cleanContact}.`;
        this.submitted = true;
        this.name = "";
        this.contact = "";
      },
    })
  );
};
