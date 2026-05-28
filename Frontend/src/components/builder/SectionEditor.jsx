import React from 'react';
import { useDispatch } from 'react-redux';
import {
  updateEducation, removeEducation,
  updateExperience, removeExperience,
  addBullet, updateBullet, removeBullet,
} from '../../store/resumeSlice';

export default function SectionEditor({ section, items, onAdd }) {
  const dispatch = useDispatch();
  const isEdu = section === 'education';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {items.map(item => (
        isEdu
          ? <EduCard key={item.id} item={item} dispatch={dispatch} />
          : <ExpCard key={item.id} item={item} dispatch={dispatch} />
      ))}
      <button onClick={onAdd} style={addBtnStyle}>
        + Add {isEdu ? 'education' : 'experience'}
      </button>
    </div>
  );
}

function EduCard({ item, dispatch }) {
  const update = patch => dispatch(updateEducation({ ...item, ...patch }));

  return (
    <Card onRemove={() => dispatch(removeEducation(item.id))}>
      <Row>
        <Field label="School" value={item.school} onChange={v => update({ school: v })} />
        <Field label="Degree" value={item.degree} onChange={v => update({ degree: v })} />
      </Row>
      <Row>
        <Field label="Field of study" value={item.field || ''} onChange={v => update({ field: v })} />
        <Field label="Year" value={item.year} onChange={v => update({ year: v })} placeholder="2020 – 2024" />
      </Row>
    </Card>
  );
}

function ExpCard({ item, dispatch }) {
  const update = patch => dispatch(updateExperience({ ...item, ...patch }));

  return (
    <Card onRemove={() => dispatch(removeExperience(item.id))}>
      <Row>
        <Field label="Company" value={item.company} onChange={v => update({ company: v })} />
        <Field label="Role / Title" value={item.role} onChange={v => update({ role: v })} />
      </Row>
      <Field label="Period" value={item.period} onChange={v => update({ period: v })} placeholder="Jan 2022 – Present" />
      <div style={{ marginTop: '12px' }}>
        <label style={labelStyle}>Bullet points</label>
        {(item.bullets || []).map((bullet, idx) => (
          <div key={idx} style={{ display: 'flex', gap: '6px', marginTop: '6px', alignItems: 'flex-start' }}>
            <textarea
              value={bullet}
              rows={2}
              onChange={e => dispatch(updateBullet({ expId: item.id, bulletIdx: idx, text: e.target.value }))}
              style={{ ...inputStyle, flex: 1, resize: 'vertical' }}
              placeholder="Describe an achievement with measurable impact..."
            />
            <button
              onClick={() => dispatch(removeBullet({ expId: item.id, bulletIdx: idx }))}
              style={iconBtnStyle}
              title="Remove bullet"
            >
              ×
            </button>
          </div>
        ))}
        <button onClick={() => dispatch(addBullet(item.id))} style={ghostBtnStyle}>
          + Add bullet
        </button>
      </div>
    </Card>
  );
}

function Card({ children, onRemove }) {
  return (
    <div style={{
      padding: '16px',
      borderRadius: '12px',
      border: '1px solid var(--color-border-tertiary)',
      background: 'var(--color-background-primary)',
      position: 'relative',
    }}>
      <button onClick={onRemove} style={{ ...iconBtnStyle, position: 'absolute', top: '12px', right: '12px' }}>
        ×
      </button>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {children}
      </div>
    </div>
  );
}

function Row({ children }) {
  return <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>{children}</div>;
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <span style={labelStyle}>{label}</span>
      <input
        value={value || ''}
        placeholder={placeholder || ''}
        onChange={e => onChange(e.target.value)}
        style={inputStyle}
      />
    </label>
  );
}

const inputStyle = {
  padding: '7px 10px',
  borderRadius: '7px',
  border: '1px solid var(--color-border-secondary)',
  background: 'var(--color-background-secondary)',
  color: 'var(--color-text-primary)',
  fontSize: '13px',
  fontFamily: 'var(--font-sans)',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box',
};

const labelStyle = {
  fontSize: '11px',
  color: 'var(--color-text-tertiary)',
  fontFamily: 'var(--font-sans)',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
};

const iconBtnStyle = {
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  fontSize: '16px',
  color: 'var(--color-text-tertiary)',
  padding: '2px 6px',
  borderRadius: '4px',
  lineHeight: 1,
};

const addBtnStyle = {
  padding: '10px',
  borderRadius: '10px',
  border: '1px dashed var(--color-border-secondary)',
  background: 'transparent',
  color: 'var(--color-text-secondary)',
  fontSize: '13px',
  cursor: 'pointer',
  fontFamily: 'var(--font-sans)',
};

const ghostBtnStyle = {
  marginTop: '6px',
  padding: '5px 10px',
  background: 'none',
  border: 'none',
  color: 'var(--color-text-tertiary)',
  fontSize: '12px',
  cursor: 'pointer',
  fontFamily: 'var(--font-sans)',
};