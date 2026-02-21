import React, { useState } from 'react';
import styles from './MembershipDues.module.css';

type MembershipTier = 'individual' | 'family' | 'sustaining' | 'lifetime';
type PaymentMethod = 'card' | 'check';

interface TierInfo {
  id: MembershipTier;
  label: string;
  price: number;
  description: string;
  perks: string[];
}

const tiers: TierInfo[] = [
  {
    id: 'individual',
    label: 'Individual',
    price: 25,
    description: 'For single adult members',
    perks: ['Annual meeting vote', 'Newsletter', 'Event invitations'],
  },
  {
    id: 'family',
    label: 'Family',
    price: 40,
    description: 'Household membership',
    perks: ['All household members covered', 'Annual meeting votes', 'Newsletter', 'Kids\' fishing derby entry'],
  },
  {
    id: 'sustaining',
    label: 'Sustaining',
    price: 100,
    description: 'Support conservation programs',
    perks: ['Everything in Family', 'Name in annual report', 'Supports water quality testing'],
  },
  {
    id: 'lifetime',
    label: 'Lifetime',
    price: 500,
    description: 'One-time permanent membership',
    perks: ['Permanent membership', 'All Family perks', 'Recognition plaque at annual meeting'],
  },
];

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  cardName: string;
}

const MembershipDues: React.FC = () => {
  const [selectedTier, setSelectedTier] = useState<MembershipTier>('family');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [step, setStep] = useState<'select' | 'info' | 'payment' | 'confirm'>('select');
  console.log(setStep, step)
  const [form, setForm] = useState<FormData>({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: 'ME', zip: '',
    cardNumber: '', expiry: '', cvv: '', cardName: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const tier = tiers.find(t => t.id === selectedTier)!;

  const updateForm = (field: keyof FormData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="membership" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.success}>
            <div className={styles.successIcon}>🎉</div>
            <h2>Thank You for Your Membership!</h2>
            <p>
              Welcome to the Muscongus Pond Association, {form.firstName}! Your{' '}
              <strong>{tier.label}</strong> membership has been received.
              A confirmation will be sent to <strong>{form.email}</strong>.
            </p>
            <p className={styles.successSub}>
              Your support directly funds water quality monitoring, invasive species management,
              and the programs that keep Muscongus Pond thriving for generations to come.
            </p>
            <button className={styles.btnPrimary} onClick={() => setSubmitted(false)}>
              Return to Membership
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="membership" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Join or Renew</p>
          <h2 className={styles.title}>Membership & Annual Dues</h2>
          <p className={styles.subtitle}>
            Your dues fund the programs that protect and celebrate our pond.
          </p>
        </div>

        <div className={styles.layout}>
          {/* Tier selection */}
          <div className={styles.tiers}>
            <h3 className={styles.stepTitle}>Choose Your Membership</h3>
            <div className={styles.tierGrid}>
              {tiers.map(t => (
                <button
                  key={t.id}
                  className={`${styles.tierCard} ${selectedTier === t.id ? styles.tierSelected : ''}`}
                  onClick={() => setSelectedTier(t.id)}
                >
                  <div className={styles.tierTop}>
                    <div className={styles.tierLabel}>{t.label}</div>
                    <div className={styles.tierPrice}>
                      <span className={styles.tierDollar}>$</span>
                      {t.price}
                      {t.id !== 'lifetime' && <span className={styles.tierPer}>/yr</span>}
                    </div>
                  </div>
                  <p className={styles.tierDesc}>{t.description}</p>
                  <ul className={styles.tierPerks}>
                    {t.perks.map(p => (
                      <li key={p}><span>✓</span> {p}</li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className={styles.formPanel}>
            <div className={styles.orderSummary}>
              <div className={styles.summaryRow}>
                <span>{tier.label} Membership</span>
                <span>${tier.price}{tier.id !== 'lifetime' ? '/yr' : ''}</span>
              </div>
              <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
                <span>Total Due Today</span>
                <span>${tier.price}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <h3 className={styles.stepTitle}>Contact Information</h3>

              <div className={styles.row2}>
                <label className={styles.field}>
                  <span>First Name *</span>
                  <input required value={form.firstName} onChange={e => updateForm('firstName', e.target.value)} placeholder="Jane" />
                </label>
                <label className={styles.field}>
                  <span>Last Name *</span>
                  <input required value={form.lastName} onChange={e => updateForm('lastName', e.target.value)} placeholder="Smith" />
                </label>
              </div>

              <label className={styles.field}>
                <span>Email Address *</span>
                <input required type="email" value={form.email} onChange={e => updateForm('email', e.target.value)} placeholder="jane@example.com" />
              </label>

              <label className={styles.field}>
                <span>Phone (optional)</span>
                <input type="tel" value={form.phone} onChange={e => updateForm('phone', e.target.value)} placeholder="(207) 555-0100" />
              </label>

              <label className={styles.field}>
                <span>Street Address *</span>
                <input required value={form.address} onChange={e => updateForm('address', e.target.value)} placeholder="123 Pond Rd" />
              </label>

              <div className={styles.row3}>
                <label className={`${styles.field} ${styles.fieldCity}`}>
                  <span>City *</span>
                  <input required value={form.city} onChange={e => updateForm('city', e.target.value)} placeholder="Washington" />
                </label>
                <label className={styles.field}>
                  <span>State</span>
                  <input value={form.state} onChange={e => updateForm('state', e.target.value)} maxLength={2} />
                </label>
                <label className={styles.field}>
                  <span>ZIP *</span>
                  <input required value={form.zip} onChange={e => updateForm('zip', e.target.value)} placeholder="04574" maxLength={5} />
                </label>
              </div>

              <h3 className={`${styles.stepTitle} ${styles.paymentTitle}`}>Payment Method</h3>

              <div className={styles.paymentToggle}>
                <button
                  type="button"
                  className={`${styles.toggleBtn} ${paymentMethod === 'card' ? styles.toggleActive : ''}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  💳 Credit / Debit Card
                </button>
                <button
                  type="button"
                  className={`${styles.toggleBtn} ${paymentMethod === 'check' ? styles.toggleActive : ''}`}
                  onClick={() => setPaymentMethod('check')}
                >
                  ✉️ Mail a Check
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className={styles.cardFields}>
                  <label className={styles.field}>
                    <span>Name on Card *</span>
                    <input required={paymentMethod === 'card'} value={form.cardName} onChange={e => updateForm('cardName', e.target.value)} placeholder="Jane Smith" />
                  </label>
                  <label className={styles.field}>
                    <span>Card Number *</span>
                    <input
                      required={paymentMethod === 'card'}
                      value={form.cardNumber}
                      onChange={e => updateForm('cardNumber', e.target.value.replace(/\D/g, '').slice(0, 16))}
                      placeholder="1234 5678 9012 3456"
                      maxLength={16}
                    />
                  </label>
                  <div className={styles.row2}>
                    <label className={styles.field}>
                      <span>Expiry (MM/YY) *</span>
                      <input required={paymentMethod === 'card'} value={form.expiry} onChange={e => updateForm('expiry', e.target.value)} placeholder="09/27" maxLength={5} />
                    </label>
                    <label className={styles.field}>
                      <span>CVV *</span>
                      <input required={paymentMethod === 'card'} type="password" value={form.cvv} onChange={e => updateForm('cvv', e.target.value.slice(0, 4))} placeholder="•••" maxLength={4} />
                    </label>
                  </div>
                  <p className={styles.secureNote}>🔒 Your payment is processed securely. We never store card details.</p>
                </div>
              )}

              {paymentMethod === 'check' && (
                <div className={styles.checkInstructions}>
                  <p>Please make your check payable to:</p>
                  <div className={styles.checkAddress}>
                    <strong>Muscongus Pond Association</strong><br />
                    P.O. Box 47<br />
                    Washington, ME 04574
                  </div>
                  <p>Include your name, address, and membership level in the memo line. You will receive a confirmation letter within 2 weeks.</p>
                </div>
              )}

              <button type="submit" className={styles.submitBtn}>
                {paymentMethod === 'card'
                  ? `Pay $${tier.price} & Join`
                  : `Submit Membership Form`}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MembershipDues;
