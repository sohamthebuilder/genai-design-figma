import { type FormEvent, type ChangeEvent, useState, useCallback } from "react";
import "./AdmissionPage.css";

interface FormData {
  fullName: string;
  dob: string;
  gender: string;
  grade: string;
  email: string;
  phone: string;
  guardian: string;
  prevSchool: string;
  referral: string;
  satisfaction: number;
  photo: File | null;
  address: string;
  terms: boolean;
}

interface FormErrors {
  fullName?: string;
  dob?: string;
  gender?: string;
  grade?: string;
  email?: string;
  phone?: string;
  guardian?: string;
  prevSchool?: string;
  referral?: string;
  photo?: string;
  address?: string;
  terms?: string;
}

const INITIAL_DATA: FormData = {
  fullName: "",
  dob: "",
  gender: "",
  grade: "",
  email: "",
  phone: "",
  guardian: "",
  prevSchool: "",
  referral: "",
  satisfaction: 7,
  photo: null,
  address: "",
  terms: false,
};

const NAME_REGEX = /^[A-Za-z\s.'-]{2,80}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\+?[\d\s()-]{7,15}$/;
const MAX_PHOTO_SIZE = 2 * 1024 * 1024; // 2 MB

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Full name is required.";
  } else if (!NAME_REGEX.test(data.fullName.trim())) {
    errors.fullName = "Only letters, spaces, hyphens, and apostrophes (2–80 chars).";
  }

  if (!data.dob) {
    errors.dob = "Date of birth is required.";
  } else {
    const birth = new Date(data.dob);
    const today = new Date();
    const age = today.getFullYear() - birth.getFullYear();
    if (birth > today) errors.dob = "Date of birth cannot be in the future.";
    else if (age < 2 || age > 20) errors.dob = "Student age must be between 2 and 20.";
  }

  if (!data.gender) errors.gender = "Please select a gender.";

  if (!data.grade) errors.grade = "Please select a grade.";

  if (!data.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!data.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!PHONE_REGEX.test(data.phone.trim())) {
    errors.phone = "Enter a valid phone number (7–15 digits).";
  }

  if (!data.guardian.trim()) {
    errors.guardian = "Guardian name is required.";
  } else if (!NAME_REGEX.test(data.guardian.trim())) {
    errors.guardian = "Only letters, spaces, hyphens, and apostrophes (2–80 chars).";
  }

  if (data.photo && data.photo.size > MAX_PHOTO_SIZE) {
    errors.photo = "Photo must be smaller than 2 MB.";
  }

  if (!data.address.trim()) {
    errors.address = "Residential address is required.";
  } else if (data.address.trim().length < 10) {
    errors.address = "Address should be at least 10 characters.";
  }

  if (!data.terms) errors.terms = "You must agree to the admission policy.";

  return errors;
}

function AdmissionPage() {
  const [formData, setFormData] = useState<FormData>({ ...INITIAL_DATA });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Set<string>>(new Set());

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name, type, value } = e.target;

      setFormData((prev) => {
        if (type === "checkbox") return { ...prev, [name]: (e.target as HTMLInputElement).checked };
        if (type === "file") {
          const files = (e.target as HTMLInputElement).files;
          return { ...prev, [name]: files?.[0] ?? null };
        }
        if (type === "range") return { ...prev, [name]: Number(value) };
        return { ...prev, [name]: value };
      });

      setTouched((prev) => new Set(prev).add(name));
    },
    [],
  );

  const handleBlur = useCallback(
    (e: { target: { name: string } }) => {
      const { name } = e.target;
      setTouched((prev) => new Set(prev).add(name));
      const fieldErrors = validate(formData);
      setErrors((prev) => ({
        ...prev,
        [name]: fieldErrors[name as keyof FormErrors],
      }));
    },
    [formData],
  );

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const validationErrors = validate(formData);
      setErrors(validationErrors);
      setTouched(new Set(Object.keys(INITIAL_DATA)));

      if (Object.keys(validationErrors).length === 0) {
        setSubmitted(true);
      }
    },
    [formData],
  );

  const handleReset = useCallback(() => {
    setFormData({ ...INITIAL_DATA });
    setErrors({});
    setTouched(new Set());
    setSubmitted(false);
  }, []);

  const fieldError = (name: keyof FormErrors) =>
    touched.has(name) && errors[name] ? errors[name] : undefined;

  if (submitted) {
    return (
      <>
        <Header />
        <section className="form-section" style={{ textAlign: "center" }}>
          <div className="form-card">
            <div className="success-icon" aria-hidden="true">&#10003;</div>
            <h2 className="form-section__heading" style={{ marginBottom: 8 }}>
              Application Submitted!
            </h2>
            <p className="form-section__subheading">
              Thank you, <strong>{formData.fullName}</strong>. We've received
              your admission application for <strong>Grade {formData.grade}</strong>.
              Our admissions team will contact you at{" "}
              <strong>{formData.email}</strong> shortly.
            </p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={handleReset}
              style={{ marginTop: 24 }}
            >
              Submit Another
            </button>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <SchoolInfo />

      <section className="form-section">
        <h2 className="form-section__heading">Student Admission Form</h2>
        <p className="form-section__subheading">
          Fill out the form below to begin the admission process for the 2026–27
          academic year. Fields marked with{" "}
          <span style={{ color: "var(--color-fuschia)" }}>*</span> are required.
        </p>

        <div className="form-card">
          <form className="form-grid" onSubmit={handleSubmit} noValidate>
            {/* 1. Full Name — text */}
            <div className="field">
              <label className="field__label" htmlFor="fullName">
                Full Name <span className="field__required">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                className={`textfield ${fieldError("fullName") ? "textfield--error" : ""}`}
                type="text"
                placeholder="e.g. Aarav Sharma"
                value={formData.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!fieldError("fullName")}
                aria-describedby={fieldError("fullName") ? "fullName-err" : undefined}
              />
              {fieldError("fullName") && (
                <span id="fullName-err" className="field__error" role="alert">
                  {fieldError("fullName")}
                </span>
              )}
            </div>

            {/* 2. Date of Birth — date */}
            <div className="field">
              <label className="field__label" htmlFor="dob">
                Date of Birth <span className="field__required">*</span>
              </label>
              <input
                id="dob"
                name="dob"
                className={`textfield ${fieldError("dob") ? "textfield--error" : ""}`}
                type="date"
                value={formData.dob}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!fieldError("dob")}
                aria-describedby={fieldError("dob") ? "dob-err" : undefined}
              />
              {fieldError("dob") && (
                <span id="dob-err" className="field__error" role="alert">
                  {fieldError("dob")}
                </span>
              )}
            </div>

            {/* 3. Gender — radio */}
            <div className="field">
              <span className="field__label">
                Gender <span className="field__required">*</span>
              </span>
              <div className="radio-group" role="radiogroup" aria-label="Gender">
                {["Male", "Female", "Other"].map((g) => (
                  <label className="radio-option" key={g}>
                    <input
                      type="radio"
                      name="gender"
                      value={g.toLowerCase()}
                      checked={formData.gender === g.toLowerCase()}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    <span className="radio-option__text">{g}</span>
                  </label>
                ))}
              </div>
              {fieldError("gender") && (
                <span className="field__error" role="alert">
                  {fieldError("gender")}
                </span>
              )}
            </div>

            {/* 4. Grade Applying For — select */}
            <div className="field">
              <label className="field__label" htmlFor="grade">
                Grade Applying For <span className="field__required">*</span>
              </label>
              <select
                id="grade"
                name="grade"
                className={`selectfield ${fieldError("grade") ? "selectfield--error" : ""}`}
                value={formData.grade}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!fieldError("grade")}
                aria-describedby={fieldError("grade") ? "grade-err" : undefined}
              >
                <option value="" disabled>Select a grade</option>
                <option value="nursery">Nursery</option>
                <option value="lkg">LKG</option>
                <option value="ukg">UKG</option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={String(i + 1)}>
                    Grade {i + 1}
                  </option>
                ))}
              </select>
              {fieldError("grade") && (
                <span id="grade-err" className="field__error" role="alert">
                  {fieldError("grade")}
                </span>
              )}
            </div>

            {/* 5. Email Address — email */}
            <div className="field">
              <label className="field__label" htmlFor="email">
                Parent/Guardian Email <span className="field__required">*</span>
              </label>
              <input
                id="email"
                name="email"
                className={`textfield ${fieldError("email") ? "textfield--error" : ""}`}
                type="email"
                placeholder="parent@example.com"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!fieldError("email")}
                aria-describedby={fieldError("email") ? "email-err" : undefined}
              />
              {fieldError("email") && (
                <span id="email-err" className="field__error" role="alert">
                  {fieldError("email")}
                </span>
              )}
            </div>

            {/* 6. Phone Number — tel */}
            <div className="field">
              <label className="field__label" htmlFor="phone">
                Phone Number <span className="field__required">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                className={`textfield ${fieldError("phone") ? "textfield--error" : ""}`}
                type="tel"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!fieldError("phone")}
                aria-describedby={fieldError("phone") ? "phone-err" : undefined}
              />
              {fieldError("phone") && (
                <span id="phone-err" className="field__error" role="alert">
                  {fieldError("phone")}
                </span>
              )}
            </div>

            {/* 7. Parent/Guardian Name — text */}
            <div className="field">
              <label className="field__label" htmlFor="guardian">
                Parent/Guardian Name <span className="field__required">*</span>
              </label>
              <input
                id="guardian"
                name="guardian"
                className={`textfield ${fieldError("guardian") ? "textfield--error" : ""}`}
                type="text"
                placeholder="e.g. Priya Sharma"
                value={formData.guardian}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!fieldError("guardian")}
                aria-describedby={fieldError("guardian") ? "guardian-err" : undefined}
              />
              {fieldError("guardian") && (
                <span id="guardian-err" className="field__error" role="alert">
                  {fieldError("guardian")}
                </span>
              )}
            </div>

            {/* 8. Previous School — text (optional) */}
            <div className="field">
              <label className="field__label" htmlFor="prevSchool">
                Previous School
              </label>
              <input
                id="prevSchool"
                name="prevSchool"
                className="textfield"
                type="text"
                placeholder="Name of the previous school (if any)"
                value={formData.prevSchool}
                onChange={handleChange}
              />
              <span className="field__helper">Leave blank if applying for Nursery</span>
            </div>

            {/* 9. Referral — select (optional) */}
            <div className="field">
              <label className="field__label" htmlFor="referral">
                How did you hear about us?
              </label>
              <select
                id="referral"
                name="referral"
                className="selectfield"
                value={formData.referral}
                onChange={handleChange}
              >
                <option value="" disabled>Choose an option</option>
                <option value="website">School Website</option>
                <option value="social">Social Media</option>
                <option value="friend">Friend / Family</option>
                <option value="newspaper">Newspaper / Ad</option>
                <option value="event">Open House / Event</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* 10. Interest Level — range/slider */}
            <div className="field">
              <label className="field__label" htmlFor="satisfaction">
                Interest Level (1–10)
              </label>
              <div className="range-display">
                <input
                  id="satisfaction"
                  name="satisfaction"
                  type="range"
                  min={1}
                  max={10}
                  value={formData.satisfaction}
                  onChange={handleChange}
                />
                <span className="range-value">{formData.satisfaction}</span>
              </div>
              <span className="field__helper">How interested are you in enrolling?</span>
            </div>

            {/* 11. Student Photo — file */}
            <div className="field">
              <label className="field__label">Student Passport Photo</label>
              <div className="file-input-wrapper">
                <label className="file-input-label">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 12.5V15.833C17 16.2754 16.8244 16.6993 16.5118 17.0118C16.1993 17.3244 15.7754 17.5 15.333 17.5H4.667C4.22464 17.5 3.80072 17.3244 3.48816 17.0118C3.1756 16.6993 3 16.2754 3 15.833V12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M13.333 6.667L10 3.333L6.667 6.667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M10 3.333V12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {formData.photo ? formData.photo.name : "Upload photo (JPG, PNG — max 2 MB)"}
                </label>
                <input
                  type="file"
                  name="photo"
                  accept="image/jpeg,image/png"
                  onChange={handleChange}
                />
              </div>
              {fieldError("photo") && (
                <span className="field__error" role="alert">{fieldError("photo")}</span>
              )}
            </div>

            {/* 12. Address — textarea */}
            <div className="field form-grid--full">
              <label className="field__label" htmlFor="address">
                Residential Address <span className="field__required">*</span>
              </label>
              <textarea
                id="address"
                name="address"
                className={`textfield textfield--textarea ${fieldError("address") ? "textfield--error" : ""}`}
                placeholder="House/Flat No., Street, City, State, PIN Code"
                value={formData.address}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!fieldError("address")}
                aria-describedby={fieldError("address") ? "address-err" : undefined}
              />
              {fieldError("address") && (
                <span id="address-err" className="field__error" role="alert">
                  {fieldError("address")}
                </span>
              )}
            </div>

            {/* 13. Terms — checkbox */}
            <div className="field form-grid--full">
              <label className="checkbox-option">
                <input
                  type="checkbox"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleChange}
                />
                <span className="checkbox-option__text">
                  I confirm that the information provided is accurate and I agree
                  to the school's{" "}
                  <a href="#terms">admission policy &amp; terms</a>.
                </span>
              </label>
              {fieldError("terms") && (
                <span className="field__error" role="alert">
                  {fieldError("terms")}
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="form-actions">
              <button type="submit" className="btn btn--primary">
                Submit Application
              </button>
              <button type="button" className="btn btn--secondary" onClick={handleReset}>
                Reset
              </button>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="header__overlay" />
      <div className="header__content">
        <p className="header__logo">Est. 1987</p>
        <h1 className="header__title">Greenwood Academy</h1>
        <p className="header__subtitle">
          Nurturing curious minds and building tomorrow's leaders through
          academic excellence, creativity, and character.
        </p>
      </div>
    </header>
  );
}

function SchoolInfo() {
  return (
    <section className="school-info">
      <div className="school-info__item">
        <span className="school-info__value">35+</span>
        <span className="school-info__label">Years of Excellence</span>
      </div>
      <div className="school-info__item">
        <span className="school-info__value">98%</span>
        <span className="school-info__label">Graduation Rate</span>
      </div>
      <div className="school-info__item">
        <span className="school-info__value">1:15</span>
        <span className="school-info__label">Teacher–Student Ratio</span>
      </div>
      <div className="school-info__item">
        <span className="school-info__value">50+</span>
        <span className="school-info__label">Extracurricular Programs</span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <h3 className="footer__brand-name">Greenwood Academy</h3>
          <p className="footer__brand-desc">
            A CBSE-affiliated co-educational institution committed to holistic
            education since 1987. Campus: 12 Elm Street, Bangalore 560001.
          </p>
        </div>
        <div>
          <p className="footer__col-title">Quick Links</p>
          <ul className="footer__links">
            <li><a href="#about" className="footer__link">About Us</a></li>
            <li><a href="#academics" className="footer__link">Academics</a></li>
            <li><a href="#admissions" className="footer__link">Admissions</a></li>
            <li><a href="#contact" className="footer__link">Contact</a></li>
          </ul>
        </div>
        <div>
          <p className="footer__col-title">Connect</p>
          <ul className="footer__links">
            <li><a href="tel:+918012345678" className="footer__link">+91 80 1234 5678</a></li>
            <li><a href="mailto:admissions@greenwood.edu" className="footer__link">admissions@greenwood.edu</a></li>
            <li><a href="#facebook" className="footer__link">Facebook</a></li>
            <li><a href="#instagram" className="footer__link">Instagram</a></li>
          </ul>
        </div>
      </div>
      <hr className="footer__divider" />
      <div className="footer__bottom">
        <p className="footer__copy">&copy; 2026 Greenwood Academy. All rights reserved.</p>
        <p className="footer__copy">
          Designed with the{" "}
          <a
            href="https://www.figma.com/design/VcspUplz571h4zmABSyKH8/"
            className="footer__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            system-ui Design System
          </a>
        </p>
      </div>
    </footer>
  );
}

export default AdmissionPage;
