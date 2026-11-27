import { useId, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import useEnquiryForm from '../useEnquiryForm';

/**
 * A marketing enquiry form, posted to /users/enquiry through useEnquiryForm.
 *
 * `fields` drives the markup; each field's `name` is the key it is sent
 * under, so it must be one the backend keeps for that form type (name, phone,
 * email, message, and the per-type extras in websiteEnquiryService.js).
 *
 *   { name, label, type?: 'text'|'tel'|'email'|'select'|'textarea',
 *     required?, options?: string[], hint?, autoComplete?, half? }
 */

const PHONE_PATTERN = '(\\+?91)?[\\s-]?[6-9][0-9]{4}[\\s-]?[0-9]{5}';

function Field({ field, value, onChange, uid }) {
  const id = `${uid}-${field.name}`;
  const common = {
    id,
    name: field.name,
    value,
    onChange: (e) => onChange(field.name, e.target.value),
    required: field.required,
    autoComplete: field.autoComplete,
  };

  let control;
  if (field.type === 'select') {
    control = (
      <select {...common}>
        <option value="">Choose…</option>
        {field.options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    );
  } else if (field.type === 'textarea') {
    control = <textarea {...common} />;
  } else if (field.type === 'tel') {
    control = (
      <input {...common} type="tel" inputMode="numeric" pattern={PHONE_PATTERN} title="A 10-digit Indian mobile number" />
    );
  } else {
    control = <input {...common} type={field.type || 'text'} />;
  }

  return (
    <div className="fg-field">
      <label htmlFor={id}>
        {field.label}
        {!field.required && <span className="fg-field__hint"> (optional)</span>}
      </label>
      {control}
      {field.hint && <span className="fg-field__hint">{field.hint}</span>}
    </div>
  );
}

export default function EnquiryForm({ type, fields, submitLabel = 'Send', doneTitle, doneText }) {
  const uid = useId();
  const { submitted, sending, error, submit } = useEnquiryForm(type);
  const [values, setValues] = useState(() => Object.fromEntries(fields.map((f) => [f.name, ''])));
  const set = (name, value) => setValues((v) => ({ ...v, [name]: value }));

  if (submitted) {
    return (
      <div className="fg-form__done" role="status">
        <h3 className="fg-h3">{doneTitle || 'Thanks, we have it.'}</h3>
        <p>{doneText || 'Someone from our team will get back to you.'}</p>
      </div>
    );
  }

  // Pair up fields marked `half` into two-column rows.
  const rows = [];
  for (let i = 0; i < fields.length; i += 1) {
    const f = fields[i];
    if (f.half && fields[i + 1]?.half) {
      rows.push([f, fields[i + 1]]);
      i += 1;
    } else {
      rows.push([f]);
    }
  }

  return (
    <form className="fg-form" onSubmit={(e) => submit(e, values)}>
      {rows.map((row) =>
        row.length === 2 ? (
          <div className="fg-form__row" key={row[0].name}>
            {row.map((f) => (
              <Field key={f.name} field={f} value={values[f.name]} onChange={set} uid={uid} />
            ))}
          </div>
        ) : (
          <Field key={row[0].name} field={row[0]} value={values[row[0].name]} onChange={set} uid={uid} />
        ),
      )}
      {error && <p className="fg-form__error" role="alert">{error}</p>}
      <button type="submit" className="fg-btn fg-btn--navy" disabled={sending}>
        {sending ? 'Sending…' : submitLabel}
        {!sending && <ArrowRight size={18} className="fg-btn__arrow" aria-hidden="true" />}
      </button>
    </form>
  );
}
