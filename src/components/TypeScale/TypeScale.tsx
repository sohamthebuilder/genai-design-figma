import "./TypeScale.css";

const typographyStyles = [
  {
    id: "h1",
    label: "Title/Header 1",
    specs: (
      <>
        <p>Family: Work Sans</p>
        <p>Weight: Bold</p>
        <p>Size: 64px</p>
        <p>Letter Spacing: -2%</p>
      </>
    ),
    sample: "Title/Header 1",
    sampleClass: "type-scale__sample--h1",
  },
  {
    id: "h2",
    label: "Header 2",
    specs: (
      <>
        <p>Family: Work Sans</p>
        <p>Weight: Bold</p>
        <p>Size: 40px</p>
        <p>Letter Spacing: -2%</p>
      </>
    ),
    sample: "Header 2",
    sampleClass: "type-scale__sample--h2",
  },
  {
    id: "h3",
    label: "Header 3",
    specs: (
      <>
        <p>Family: Work Sans</p>
        <p>Weight: Bold</p>
        <p>Size: 24px</p>
        <p>Letter Spacing: -2%</p>
      </>
    ),
    sample: "Header 3",
    sampleClass: "type-scale__sample--h3",
  },
  {
    id: "subtitle",
    label: "Subtitle/Body Large",
    specs: (
      <>
        <p>Family: Work Sans</p>
        <p>Weight: Medium</p>
        <p>Size: 24px</p>
      </>
    ),
    sample: "Subtitle",
    sampleClass: "type-scale__sample--subtitle",
  },
  {
    id: "body",
    label: "Body",
    specs: (
      <>
        <p>Family: Work Sans</p>
        <p>Weight: Medium</p>
        <p>Size: 16px</p>
        <p>Line Height: 140%</p>
      </>
    ),
    sample: "Body",
    sampleClass: "type-scale__sample--body",
  },
  {
    id: "bold",
    label: "Bold",
    specs: <p>Font Weight: Bold</p>,
    sample: "Body",
    sampleClass: "type-scale__sample--bold",
  },
  {
    id: "small",
    label: "Small",
    specs: (
      <>
        <p>Family: Work Sans</p>
        <p>Weight: Medium</p>
        <p>Size: 14px</p>
      </>
    ),
    sample: "Smaller text here",
    sampleClass: "type-scale__sample--small",
  },
  {
    id: "pretitle",
    label: "Pre Title",
    specs: (
      <>
        <p>Family: Work Sans</p>
        <p>Weight: Bold</p>
        <p>Size: 10px</p>
        <p>Letter Spacing: 3%</p>
      </>
    ),
    sample: "Pre title",
    sampleClass: "type-scale__sample--pretitle",
  },
  {
    id: "button",
    label: "Button Text",
    specs: (
      <>
        <p>Family: Work Sans</p>
        <p>Weight: Bold</p>
        <p>Size: 10px</p>
        <p>Letter Spacing: 3%</p>
      </>
    ),
    sample: "Button Text",
    sampleClass: "type-scale__sample--button",
  },
  {
    id: "link",
    label: "Link",
    specs: (
      <>
        <p>Family: Work Sans</p>
        <p>Weight: Bold</p>
        <p>Size: 16px</p>
        <p>Decoration: Underline</p>
      </>
    ),
    sample: "Link Text",
    sampleClass: "type-scale__sample--link",
    isLink: true,
  },
];

export default function TypeScale() {
  return (
    <div className="type-scale" data-name="Type Scale">
      <header className="type-scale__header">
        <h1 className="type-scale__title">Typography</h1>
      </header>

      {typographyStyles.map((style) => (
        <section key={style.id} className="type-scale__section">
          <hr className="type-scale__divider" aria-hidden />
          <div className="type-scale__row">
            <span className="type-scale__label">{style.label}</span>
            <div className="type-scale__specs">{style.specs}</div>
            {style.isLink ? (
              <a
                href="#"
                className={`type-scale__sample ${style.sampleClass}`}
                onClick={(e) => e.preventDefault()}
              >
                {style.sample}
              </a>
            ) : (
              <span className={`type-scale__sample ${style.sampleClass}`}>
                {style.sample}
              </span>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
