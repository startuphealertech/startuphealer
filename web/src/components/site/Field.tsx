/**
 * Form field of the approved design (`.fld`): label (red * when required, "(optional)" hint), the control,
 * and an error line that shows when `error` is set (the `.bad` state also outlines the control in red).
 * The control should pass `aria-describedby={errId(id)}` so the message is announced.
 */
export const errId = (id: string) => `${id}-err`;

export default function Field({
  id,
  label,
  required,
  optional,
  error,
  full,
  children,
}: {
  id: string;
  label: React.ReactNode;
  required?: boolean;
  optional?: boolean;
  error?: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`fld${full ? " full" : ""}${error ? " bad" : ""}`}>
      <label htmlFor={id}>
        {label}
        {required && (
          <>
            {" "}
            <i>*</i>
          </>
        )}
        {optional && (
          <>
            {" "}
            <small>(optional)</small>
          </>
        )}
      </label>
      {children}
      <span className="f-err" id={errId(id)}>
        {error}
      </span>
    </div>
  );
}
