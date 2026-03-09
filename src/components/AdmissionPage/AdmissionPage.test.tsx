import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AdmissionPage from "./AdmissionPage";

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/full name/i), "Aarav Sharma");
  await user.type(screen.getByLabelText(/date of birth/i), "2015-06-15");
  await user.click(screen.getByLabelText("Male"));
  await user.selectOptions(screen.getByLabelText(/grade applying for/i), "5");
  await user.type(screen.getByLabelText(/parent\/guardian email/i), "parent@example.com");
  await user.type(screen.getByLabelText(/phone number/i), "+91 98765 43210");
  await user.type(screen.getByLabelText(/parent\/guardian name/i), "Priya Sharma");
  await user.type(screen.getByLabelText(/residential address/i), "42 Elm Street, Bangalore 560001");
  await user.click(screen.getByRole("checkbox"));
}

describe("AdmissionPage — Submit button", () => {
  it("shows validation errors when submitting an empty form", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    await user.click(screen.getByRole("button", { name: /submit application/i }));

    const alerts = screen.getAllByRole("alert");
    expect(alerts.length).toBeGreaterThanOrEqual(7);
    expect(screen.getByText(/full name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/date of birth is required/i)).toBeInTheDocument();
    expect(screen.getByText(/please select a gender/i)).toBeInTheDocument();
    expect(screen.getByText(/please select a grade/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/phone number is required/i)).toBeInTheDocument();
    expect(screen.getByText(/guardian name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/residential address is required/i)).toBeInTheDocument();
    expect(screen.getByText(/you must agree to the admission policy/i)).toBeInTheDocument();
  });

  it("shows specific validation error for invalid email format", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    const emailInput = screen.getByLabelText(/parent\/guardian email/i);
    await user.type(emailInput, "not-an-email");
    await user.tab();

    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
  });

  it("shows specific validation error for invalid phone format", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    const phoneInput = screen.getByLabelText(/phone number/i);
    await user.type(phoneInput, "12");
    await user.tab();

    expect(screen.getByText(/enter a valid phone number/i)).toBeInTheDocument();
  });

  it("shows validation error for invalid name (numbers)", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    await user.type(screen.getByLabelText(/full name/i), "Abc123");
    await user.tab();

    expect(screen.getByText(/only letters, spaces, hyphens/i)).toBeInTheDocument();
  });

  it("shows validation error for short address", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    await user.type(screen.getByLabelText(/residential address/i), "Short");
    await user.tab();

    expect(screen.getByText(/address should be at least 10 characters/i)).toBeInTheDocument();
  });

  it("submits successfully with all valid fields and shows confirmation", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /submit application/i }));

    expect(screen.getByText(/application submitted/i)).toBeInTheDocument();
    expect(screen.getByText(/aarav sharma/i)).toBeInTheDocument();
    expect(screen.getByText(/grade 5/i)).toBeInTheDocument();
    expect(screen.getByText(/parent@example.com/i)).toBeInTheDocument();
  });

  it("does not submit when terms checkbox is unchecked", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    await user.type(screen.getByLabelText(/full name/i), "Aarav Sharma");
    await user.type(screen.getByLabelText(/date of birth/i), "2015-06-15");
    await user.click(screen.getByLabelText("Male"));
    await user.selectOptions(screen.getByLabelText(/grade applying for/i), "5");
    await user.type(screen.getByLabelText(/parent\/guardian email/i), "parent@example.com");
    await user.type(screen.getByLabelText(/phone number/i), "+91 98765 43210");
    await user.type(screen.getByLabelText(/parent\/guardian name/i), "Priya Sharma");
    await user.type(screen.getByLabelText(/residential address/i), "42 Elm Street, Bangalore 560001");
    // intentionally skipping checkbox

    await user.click(screen.getByRole("button", { name: /submit application/i }));

    expect(screen.queryByText(/application submitted/i)).not.toBeInTheDocument();
    expect(screen.getByText(/you must agree to the admission policy/i)).toBeInTheDocument();
  });

  it("returns to form via 'Submit Another' button after successful submit", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /submit application/i }));
    expect(screen.getByText(/application submitted/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /submit another/i }));
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect((screen.getByLabelText(/full name/i) as HTMLInputElement).value).toBe("");
  });
});

describe("AdmissionPage — Reset button", () => {
  it("clears all fields back to their initial values", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    await user.type(screen.getByLabelText(/full name/i), "Aarav Sharma");
    await user.type(screen.getByLabelText(/parent\/guardian email/i), "test@test.com");
    await user.type(screen.getByLabelText(/phone number/i), "+91 12345 67890");
    await user.type(screen.getByLabelText(/residential address/i), "42 Elm Street, Bangalore");
    await user.click(screen.getByLabelText("Female"));

    expect((screen.getByLabelText(/full name/i) as HTMLInputElement).value).toBe("Aarav Sharma");

    await user.click(screen.getByRole("button", { name: /reset/i }));

    expect((screen.getByLabelText(/full name/i) as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText(/parent\/guardian email/i) as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText(/phone number/i) as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText(/residential address/i) as HTMLTextAreaElement).value).toBe("");
    expect((screen.getByLabelText("Female") as HTMLInputElement).checked).toBe(false);
  });

  it("clears validation errors on reset", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    await user.click(screen.getByRole("button", { name: /submit application/i }));
    expect(screen.getAllByRole("alert").length).toBeGreaterThan(0);

    await user.click(screen.getByRole("button", { name: /reset/i }));
    expect(screen.queryAllByRole("alert")).toHaveLength(0);
  });

  it("resets the grade dropdown to its default placeholder", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    const gradeSelect = screen.getByLabelText(/grade applying for/i) as HTMLSelectElement;
    await user.selectOptions(gradeSelect, "8");
    expect(gradeSelect.value).toBe("8");

    await user.click(screen.getByRole("button", { name: /reset/i }));
    expect(gradeSelect.value).toBe("");
  });

  it("resets the interest slider to default value of 7", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    const slider = screen.getByLabelText(/interest level/i) as HTMLInputElement;
    expect(slider.value).toBe("7");

    await user.click(screen.getByRole("button", { name: /reset/i }));
    expect(slider.value).toBe("7");
  });

  it("unchecks the terms checkbox on reset", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    const checkbox = screen.getByRole("checkbox");
    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    await user.click(screen.getByRole("button", { name: /reset/i }));
    expect(checkbox).not.toBeChecked();
  });
});

describe("AdmissionPage — Field-level validation on blur", () => {
  it("validates full name on blur and clears error when corrected", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    const nameInput = screen.getByLabelText(/full name/i);
    await user.click(nameInput);
    await user.tab();
    expect(screen.getByText(/full name is required/i)).toBeInTheDocument();

    await user.type(nameInput, "Valid Name");
    await user.tab();
    expect(screen.queryByText(/full name is required/i)).not.toBeInTheDocument();
  });

  it("validates email format on blur", async () => {
    const user = userEvent.setup();
    render(<AdmissionPage />);

    const emailInput = screen.getByLabelText(/parent\/guardian email/i);
    await user.type(emailInput, "bad");
    await user.tab();
    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();

    await user.clear(emailInput);
    await user.type(emailInput, "good@email.com");
    await user.tab();
    expect(screen.queryByText(/enter a valid email address/i)).not.toBeInTheDocument();
  });
});
