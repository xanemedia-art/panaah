import {
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  Check,
  CheckCircle2,
  Printer,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import {
  BOOKING_ADDONS,
  MEAL_PLANS,
  PROPERTY_CONFIG,
  ROOMS,
} from '../data/retreatData';
import { initFormAriaSync } from '../utils/webModern';

function formatIsoOffset(daysFromToday: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  return d.toISOString().split('T')[0];
}

function diffNights(startIso: string, endIso: string): number {
  const start = new Date(startIso);
  const end = new Date(endIso);
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Number.isFinite(diff) && diff > 0 ? diff : 1;
}

const PROMO_CODES: Record<string, { label: string; rate: number; minNights: number }> = {
  STAY3: { label: 'Extended Stay Privilege (10% off 3+ nights)', rate: 0.1, minNights: 3 },
  PANAAH10: { label: 'Direct Sanctuary Welcome (10% off)', rate: 0.1, minNights: 1 },
};

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const formRef = useRef<HTMLFormElement | null>(null);

  const initialRoomParam = searchParams.get('room') || '';
  const initialRoom =
    ROOMS.find((r) => r.slug === initialRoomParam || r.id === initialRoomParam)?.slug ??
    ROOMS[0].slug;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [checkIn, setCheckIn] = useState(() => searchParams.get('checkIn') || formatIsoOffset(7));
  const [checkOut, setCheckOut] = useState(() => searchParams.get('checkOut') || formatIsoOffset(10));
  const [adults, setAdults] = useState(() => Number(searchParams.get('adults')) || 2);
  const [children, setChildren] = useState(0);
  const [roomCount, setRoomCount] = useState(1);
  const [fullEstateBuyout, setFullEstateBuyout] = useState(initialRoomParam === 'villa-buyout');

  const [selectedRoomSlug, setSelectedRoomSlug] = useState(initialRoom);
  const [mealPlanId, setMealPlanId] = useState<'ep' | 'cp' | 'map'>('cp');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['bonfire-kahwa']);

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string>('');
  const [promoError, setPromoError] = useState('');

  // Guest Details (Step 4)
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [originCity, setOriginCity] = useState('');
  const [arrivalWindow, setArrivalWindow] = useState('2:00 PM – 5:00 PM');
  const [dietaryPref, setDietaryPref] = useState('Standard');
  const [paymentMode, setPaymentMode] = useState<'advance-30' | 'pay-at-property'>('advance-30');
  const [specialNotes, setSpecialNotes] = useState('');
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);

  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (step !== 4 || bookingRef) return;
    const form = formRef.current;
    if (!form) return;
    return initFormAriaSync(form);
  }, [step, bookingRef]);

  const nights = useMemo(() => diffNights(checkIn, checkOut), [checkIn, checkOut]);
  const selectedRoom = ROOMS.find((r) => r.slug === selectedRoomSlug) ?? ROOMS[0];
  const selectedMealPlan = MEAL_PLANS.find((m) => m.id === mealPlanId) ?? MEAL_PLANS[0];

  const effectiveRoomCount = fullEstateBuyout ? 1 : roomCount;
  const baseNightly = fullEstateBuyout ? 145000 : selectedRoom.pricePerNight;
  const mealPerNight = fullEstateBuyout ? 0 : selectedMealPlan.perNightDelta * effectiveRoomCount;

  const accommodationSubtotal = baseNightly * nights * effectiveRoomCount;
  const mealSubtotal = mealPerNight * nights;

  const totalGuests = adults + children;
  const addonsSubtotal = useMemo(() => {
    return selectedAddons.reduce((sum, id) => {
      const addon = BOOKING_ADDONS.find((a) => a.id === id);
      if (!addon) return sum;
      return sum + (addon.pricingMode === 'per-guest' ? addon.price * totalGuests : addon.price);
    }, 0);
  }, [selectedAddons, totalGuests]);

  const promoObj = appliedPromo ? PROMO_CODES[appliedPromo] : undefined;
  const promoEligible = promoObj && nights >= promoObj.minNights;
  const discountAmount = promoEligible
    ? Math.round((accommodationSubtotal + mealSubtotal) * promoObj.rate)
    : 0;

  const taxableRoomTotal = accommodationSubtotal + mealSubtotal - discountAmount;
  const effectivePerNightPerRoom = taxableRoomTotal / (nights * effectiveRoomCount);
  const gstRate = effectivePerNightPerRoom > 7500 ? 0.18 : 0.12;
  const taxesAndFees = Math.round(taxableRoomTotal * gstRate + addonsSubtotal * 0.18);
  const grandTotal = taxableRoomTotal + addonsSubtotal + taxesAndFees;
  const payableNow = paymentMode === 'advance-30' ? Math.round(grandTotal * 0.3) : 0;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setAppliedPromo('');
      setPromoError('');
      return;
    }
    const found = PROMO_CODES[code];
    if (!found) {
      setPromoError('Code not recognized. Try STAY3 (3+ nights) or PANAAH10.');
      setAppliedPromo('');
      return;
    }
    if (nights < found.minNights) {
      setPromoError(`${code} requires a minimum stay of ${found.minNights} nights.`);
      setAppliedPromo('');
      return;
    }
    setPromoError('');
    setAppliedPromo(code);
  };

  const handleConfirmBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity() || !acceptedPolicy) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      return;
    }
    const code = `PNH-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingRef(code);
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const downloadCalendarInvite = () => {
    const startCompact = checkIn.replace(/-/g, '');
    const endCompact = checkOut.replace(/-/g, '');
    const suiteLabel = fullEstateBuyout ? 'Entire Panaah Estate Buyout' : selectedRoom.title;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Panaah Manali//Reservation//EN',
      'BEGIN:VEVENT',
      `UID:${bookingRef ?? 'panaah'}@panaah.com`,
      `DTSTART;VALUE=DATE:${startCompact}`,
      `DTEND;VALUE=DATE:${endCompact}`,
      `SUMMARY:PANAAH Manali Stay — ${suiteLabel}`,
      `DESCRIPTION:Reservation ${bookingRef ?? ''} for ${adults} adults, ${children} children. Check-in 2:00 PM.`,
      `LOCATION:Panaah Manali, Himachal Pradesh (${PROPERTY_CONFIG.mapsPinUrl})`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${bookingRef ?? 'panaah-stay'}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Panaah Concierge, I have placed direct reservation ${bookingRef ?? ''} for ${
      fullEstateBuyout ? 'Entire Estate Buyout' : `${effectiveRoomCount}x ${selectedRoom.title}`
    } (${checkIn} to ${checkOut}, ${nights} nights, ${adults} Adults, ${children} Children). Guest: ${guestName}. Total: ₹${grandTotal.toLocaleString('en-IN')}.`
  );

  return (
    <>
      <PageHero
        eyebrow="DIRECT RESERVATIONS"
        title="Booking"
        accentWord="Engine"
        description="Real-time tariff calculation, meal plans, curated Himalayan experiences, and instant reservation confirmation."
        image="/images/DSC_2409.jpg"
        crumbLabel="RESERVE"
      />

      <section className="booking-engine-section">
        <div className="container">
          {!bookingRef && (
            <div className="booking-steps-bar" role="tablist" aria-label="Reservation stages">
              {[
                { n: 1 as const, label: 'Dates & Guests' },
                { n: 2 as const, label: 'Suite & Meal Plan' },
                { n: 3 as const, label: 'Add-Ons' },
                { n: 4 as const, label: 'Guest & Confirm' },
              ].map((s) => (
                <button
                  key={s.n}
                  type="button"
                  role="tab"
                  aria-selected={step === s.n}
                  className={`booking-step-pill${step === s.n ? ' is-active' : ''}${
                    step > s.n ? ' is-done' : ''
                  }`}
                  onClick={() => setStep(s.n)}
                >
                  <span className="booking-step-num">{step > s.n ? '✓' : s.n}</span>
                  <span>{s.label}</span>
                </button>
              ))}
            </div>
          )}

          {bookingRef ? (
            <div className="luxury-card" style={{ maxWidth: '820px', margin: '0 auto', padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
                <CheckCircle2 size={32} style={{ color: '#4ade80' }} />
                <div>
                  <p className="room-tier" style={{ marginBottom: '0.2rem' }}>RESERVATION REQUEST CONFIRMED</p>
                  <h2 className="section-heading" style={{ fontSize: '2.15rem', margin: 0 }}>
                    Reference <span className="accent">{bookingRef}</span>
                  </h2>
                </div>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.75rem' }}>
                Thank you, <strong>{guestName}</strong>. Your reservation summary has been logged for{' '}
                <strong>{checkIn}</strong> to <strong>{checkOut}</strong> ({nights} night
                {nights > 1 ? 's' : ''}). Our Manali host desk will connect with you at{' '}
                <strong>{guestEmail}</strong> and <strong>{guestPhone}</strong>.
              </p>

              <div className="luxury-card" style={{ background: '#141619', marginBottom: '1.75rem' }}>
                <div className="folio-line">
                  <span>Accommodation</span>
                  <strong>
                    {fullEstateBuyout
                      ? 'Entire Panaah Estate (12 Keys)'
                      : `${effectiveRoomCount} × ${selectedRoom.title} (${selectedMealPlan.code})`}
                  </strong>
                </div>
                <div className="folio-line">
                  <span>Guests &amp; Arrival</span>
                  <span>{adults} Adults{children > 0 ? `, ${children} Children` : ''} · {arrivalWindow}</span>
                </div>
                <div className="folio-line">
                  <span>Dietary Preference</span>
                  <span>{dietaryPref}</span>
                </div>
                <hr className="folio-divider" />
                <div className="folio-total">
                  <span>Total Stay Folio</span>
                  <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="folio-line" style={{ marginTop: '0.35rem' }}>
                  <span>Payment Selection</span>
                  <span style={{ color: 'var(--gold-bright)' }}>
                    {paymentMode === 'advance-30'
                      ? `30% Advance Deposit: ₹${payableNow.toLocaleString('en-IN')}`
                      : 'Pay Full Balance at Property'}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <a
                  href={`https://wa.me/${PROPERTY_CONFIG.whatsappDigits}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-submit-gold"
                  style={{ width: 'auto', marginTop: 0, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  WHATSAPP CONCIERGE CONFIRMATION
                </a>
                <button type="button" className="btn-outline-gold" onClick={downloadCalendarInvite}>
                  <CalendarPlus size={15} /> ADD TO CALENDAR (.ICS)
                </button>
                <button type="button" className="btn-outline-gold" onClick={() => window.print()}>
                  <Printer size={15} /> PRINT FOLIO
                </button>
              </div>
            </div>
          ) : (
            <div className="booking-layout">
              <div>
                {/* STAGE 1: DATES & GUESTS */}
                {step === 1 && (
                  <div className="booking-card">
                    <p className="room-tier">STEP 01 OF 04</p>
                    <h2 className="section-heading" style={{ fontSize: '2.1rem' }}>
                      Select Dates &amp; <span className="accent">Party Size</span>
                    </h2>

                    <div className="form-grid" style={{ marginTop: '1.5rem' }}>
                      <div className="field">
                        <label htmlFor="bk-checkin">CHECK-IN DATE</label>
                        <input
                          id="bk-checkin"
                          type="date"
                          min={formatIsoOffset(0)}
                          value={checkIn}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCheckIn(val);
                            if (checkOut <= val) {
                              const next = new Date(val);
                              next.setDate(next.getDate() + 1);
                              setCheckOut(next.toISOString().split('T')[0]);
                            }
                          }}
                        />
                      </div>

                      <div className="field">
                        <label htmlFor="bk-checkout">CHECK-OUT DATE</label>
                        <input
                          id="bk-checkout"
                          type="date"
                          min={checkIn}
                          value={checkOut}
                          onChange={(e) => setCheckOut(e.target.value)}
                        />
                      </div>

                      <div className="field">
                        <label htmlFor="bk-adults">ADULTS</label>
                        <select
                          id="bk-adults"
                          value={adults}
                          onChange={(e) => setAdults(Number(e.target.value))}
                        >
                          {[1, 2, 3, 4, 5, 6, 8, 12].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? 'Adult' : 'Adults'}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="field">
                        <label htmlFor="bk-children">CHILDREN (UNDER 12)</label>
                        <select
                          id="bk-children"
                          value={children}
                          onChange={(e) => setChildren(Number(e.target.value))}
                        >
                          {[0, 1, 2, 3, 4].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? 'Child' : 'Children'}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="field field--full">
                        <label htmlFor="bk-rooms">NUMBER OF SUITES</label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                          <select
                            id="bk-rooms"
                            disabled={fullEstateBuyout}
                            value={roomCount}
                            onChange={(e) => setRoomCount(Number(e.target.value))}
                            style={{ flex: '1 1 200px' }}
                          >
                            {[1, 2, 3, 4].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? 'Suite / Room' : 'Suites / Rooms'}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            className={`filter-pill${fullEstateBuyout ? ' is-active' : ''}`}
                            onClick={() => setFullEstateBuyout((p) => !p)}
                          >
                            <Sparkles size={13} style={{ display: 'inline', marginRight: '0.35rem' }} />
                            Entire Villa Buyout (12 Keys)
                          </button>
                        </div>
                      </div>

                      <div className="field field--full">
                        <label htmlFor="bk-promo">PRIVILEGE / PROMO CODE (OPTIONAL)</label>
                        <span className="field-hint">Try STAY3 (10% off 3+ nights) or PANAAH10</span>
                        <div style={{ display: 'flex', gap: '0.65rem' }}>
                          <input
                            id="bk-promo"
                            type="text"
                            placeholder="Enter code (e.g. STAY3)"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
                          />
                          <button type="button" className="btn-outline-gold" onClick={handleApplyPromo}>
                            <Tag size={14} /> APPLY
                          </button>
                        </div>
                        {promoError && (
                          <span style={{ color: '#f87171', fontSize: '0.78rem', marginTop: '0.35rem' }}>
                            {promoError}
                          </span>
                        )}
                        {promoEligible && (
                          <span style={{ color: '#4ade80', fontSize: '0.8rem', marginTop: '0.35rem' }}>
                            Applied: {promoObj.label}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn-submit-gold"
                      onClick={() => setStep(2)}
                    >
                      VIEW AVAILABLE SUITES ({nights} NIGHT{nights > 1 ? 'S' : ''}) <ArrowRight size={14} style={{ display: 'inline', marginLeft: '0.35rem' }} />
                    </button>
                  </div>
                )}

                {/* STAGE 2: SUITE & RATE PLAN */}
                {step === 2 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {fullEstateBuyout ? (
                      <div className="booking-card">
                        <p className="room-tier">EXCLUSIVE PRIVATE SANCTUARY</p>
                        <h2 className="section-heading" style={{ fontSize: '2rem' }}>
                          Entire Panaah <span className="accent">Estate Buyout</span>
                        </h2>
                        <p className="room-desc">
                          Reserve all 12 rooms &amp; suites across the estate with private dining lounge,
                          gardens, bonfire lawn, and dedicated host team exclusively for your group.
                        </p>
                        <p style={{ color: 'var(--gold-bright)', fontSize: '1.15rem' }}>
                          ₹1,45,000 / night (includes daily breakfast for up to 24 guests)
                        </p>
                      </div>
                    ) : (
                      ROOMS.map((room) => {
                        const isSelected = room.slug === selectedRoomSlug;
                        return (
                          <div
                            key={room.id}
                            className={`suite-select-card${isSelected ? ' is-selected' : ''}`}
                          >
                            <div className="suite-select-thumb">
                              <img src={room.image} alt={room.title} />
                            </div>
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                                <div>
                                  <p className="room-tier" style={{ marginBottom: '0.25rem' }}>
                                    {room.tier} · {room.inventoryCount} SUITES AVAILABLE
                                  </p>
                                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem', margin: 0 }}>
                                    {room.title}
                                  </h3>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                  <strong style={{ color: 'var(--gold-bright)', fontSize: '1.15rem' }}>
                                    ₹{room.pricePerNight.toLocaleString('en-IN')}
                                  </strong>
                                  <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                    per night · max {room.maxAdults}A / {room.maxChildren}C
                                  </span>
                                </div>
                              </div>

                              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: '0.6rem 0 0.85rem' }}>
                                {room.description}
                              </p>

                              {isSelected ? (
                                <>
                                  <div className="rate-plan-grid">
                                    {MEAL_PLANS.map((plan) => (
                                      <button
                                        key={plan.id}
                                        type="button"
                                        className={`rate-plan-btn${mealPlanId === plan.id ? ' is-active' : ''}`}
                                        onClick={() => setMealPlanId(plan.id)}
                                      >
                                        <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em' }}>
                                          {plan.name} ({plan.code})
                                        </div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--gold-bright)', marginTop: '0.2rem' }}>
                                          {plan.perNightDelta === 0
                                            ? 'Base Tariff'
                                            : `+₹${plan.perNightDelta.toLocaleString('en-IN')}/night`}
                                        </div>
                                      </button>
                                    ))}
                                  </div>
                                </>
                              ) : (
                                <button
                                  type="button"
                                  className="btn-outline-gold"
                                  onClick={() => setSelectedRoomSlug(room.slug)}
                                >
                                  SELECT THIS SUITE
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })
                    )}

                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: '0.5rem' }}>
                      <button type="button" className="btn-outline-gold" onClick={() => setStep(1)}>
                        <ArrowLeft size={14} /> DATES &amp; GUESTS
                      </button>
                      <button
                        type="button"
                        className="btn-submit-gold"
                        style={{ width: 'auto', marginTop: 0 }}
                        onClick={() => setStep(3)}
                      >
                        CONTINUE TO ADD-ONS <ArrowRight size={14} style={{ display: 'inline', marginLeft: '0.35rem' }} />
                      </button>
                    </div>
                  </div>
                )}

                {/* STAGE 3: CURATED ADD-ONS */}
                {step === 3 && (
                  <div className="booking-card">
                    <p className="room-tier">STEP 03 OF 04</p>
                    <h2 className="section-heading" style={{ fontSize: '2.1rem' }}>
                      Curated <span className="accent">Experiences</span>
                    </h2>
                    <p className="room-desc">
                      Enhance your mountain stay with private culinary, bonfire, or transfer arrangements.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.75rem' }}>
                      {BOOKING_ADDONS.map((addon) => {
                        const checked = selectedAddons.includes(addon.id);
                        return (
                          <div
                            key={addon.id}
                            role="checkbox"
                            aria-checked={checked}
                            tabIndex={0}
                            className={`addon-card${checked ? ' is-selected' : ''}`}
                            onClick={() => toggleAddon(addon.id)}
                            onKeyDown={(e) => {
                              if (e.key === ' ' || e.key === 'Enter') {
                                e.preventDefault();
                                toggleAddon(addon.id);
                              }
                            }}
                          >
                            <div>
                              <span className="room-tier" style={{ fontSize: '0.6rem', marginBottom: '0.2rem' }}>
                                {addon.badge}
                              </span>
                              <div style={{ fontSize: '1.05rem', fontFamily: 'var(--font-serif)' }}>
                                {addon.title}
                              </div>
                              <p style={{ margin: '0.25rem 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                                {addon.description}
                              </p>
                            </div>
                            <div style={{ textAlign: 'right', flexShrink: 0 }}>
                              <strong style={{ color: 'var(--gold-bright)' }}>
                                ₹{addon.price.toLocaleString('en-IN')}
                              </strong>
                              <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                {addon.pricingMode === 'per-guest' ? 'per guest' : 'per stay'}
                              </span>
                              <span
                                style={{
                                  display: 'inline-grid',
                                  placeItems: 'center',
                                  width: '22px',
                                  height: '22px',
                                  borderRadius: '4px',
                                  marginTop: '0.4rem',
                                  background: checked ? 'var(--gold-bright)' : 'transparent',
                                  border: '1px solid rgba(212,175,55,0.55)',
                                  color: '#141619',
                                }}
                              >
                                {checked && <Check size={14} />}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                      <button type="button" className="btn-outline-gold" onClick={() => setStep(2)}>
                        <ArrowLeft size={14} /> SUITES
                      </button>
                      <button
                        type="button"
                        className="btn-submit-gold"
                        style={{ width: 'auto', marginTop: 0 }}
                        onClick={() => setStep(4)}
                      >
                        GUEST DETAILS &amp; CONFIRM <ArrowRight size={14} style={{ display: 'inline', marginLeft: '0.35rem' }} />
                      </button>
                    </div>
                  </div>
                )}

                {/* STAGE 4: GUEST FORM & CONFIRM */}
                {step === 4 && (
                  <div className="booking-card">
                    <p className="room-tier">STEP 04 OF 04</p>
                    <h2 className="section-heading" style={{ fontSize: '2.1rem' }}>
                      Guest <span className="accent">Information</span>
                    </h2>

                    <form ref={formRef} onSubmit={handleConfirmBooking} noValidate>
                      <div className="form-grid" style={{ marginTop: '1.25rem' }}>
                        <div className="field field--full">
                          <label htmlFor="bk-name">PRIMARY GUEST FULL NAME</label>
                          <input
                            id="bk-name"
                            name="guestName"
                            type="text"
                            required
                            autoComplete="name"
                            placeholder="As per government ID"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            data-error="bk-name-err"
                          />
                          <div id="bk-name-err" className="field-error">
                            Please enter the primary guest&apos;s full name.
                          </div>
                        </div>

                        <div className="field">
                          <label htmlFor="bk-email">EMAIL ADDRESS</label>
                          <span id="bk-email-hint" className="field-hint">
                            Format: you@email.com
                          </span>
                          <input
                            id="bk-email"
                            name="guestEmail"
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="you@email.com"
                            value={guestEmail}
                            onChange={(e) => setGuestEmail(e.target.value)}
                            aria-describedby="bk-email-hint"
                            data-error="bk-email-err"
                          />
                          <div id="bk-email-err" className="field-error">
                            Enter a valid email address for booking confirmation.
                          </div>
                        </div>

                        <div className="field">
                          <label htmlFor="bk-phone">MOBILE / WHATSAPP</label>
                          <span id="bk-phone-hint" className="field-hint">
                            Include country code (e.g. +91)
                          </span>
                          <input
                            id="bk-phone"
                            name="guestPhone"
                            type="tel"
                            required
                            autoComplete="tel"
                            placeholder="+91 98765 43210"
                            value={guestPhone}
                            onChange={(e) => setGuestPhone(e.target.value)}
                            aria-describedby="bk-phone-hint"
                            data-error="bk-phone-err"
                          />
                          <div id="bk-phone-err" className="field-error">
                            Please provide a mobile number for arrival coordination.
                          </div>
                        </div>

                        <div className="field">
                          <label htmlFor="bk-city">CITY OF ORIGIN</label>
                          <input
                            id="bk-city"
                            type="text"
                            placeholder="e.g. New Delhi, Chandigarh, Mumbai"
                            value={originCity}
                            onChange={(e) => setOriginCity(e.target.value)}
                          />
                        </div>

                        <div className="field">
                          <label htmlFor="bk-arrival">ESTIMATED ARRIVAL</label>
                          <select
                            id="bk-arrival"
                            value={arrivalWindow}
                            onChange={(e) => setArrivalWindow(e.target.value)}
                          >
                            <option value="2:00 PM – 5:00 PM">2:00 PM – 5:00 PM (Standard)</option>
                            <option value="5:00 PM – 8:00 PM">5:00 PM – 8:00 PM (Evening)</option>
                            <option value="After 8:00 PM">After 8:00 PM (Late Check-In)</option>
                            <option value="Early Check-In Request (11 AM)">Early Check-In Request (11 AM)</option>
                          </select>
                        </div>

                        <div className="field">
                          <label htmlFor="bk-dietary">DIETARY PREFERENCES</label>
                          <select
                            id="bk-dietary"
                            value={dietaryPref}
                            onChange={(e) => setDietaryPref(e.target.value)}
                          >
                            <option value="Standard (Veg & Non-Veg)">Standard (Veg &amp; Non-Veg)</option>
                            <option value="Pure Vegetarian">Pure Vegetarian</option>
                            <option value="Jain Kitchen Preference">Jain Kitchen Preference</option>
                            <option value="Vegan / Gluten-Free">Vegan / Gluten-Free</option>
                          </select>
                        </div>

                        <div className="field">
                          <label htmlFor="bk-paymode">SETTLEMENT PREFERENCE</label>
                          <select
                            id="bk-paymode"
                            value={paymentMode}
                            onChange={(e) =>
                              setPaymentMode(e.target.value as 'advance-30' | 'pay-at-property')
                            }
                          >
                            <option value="advance-30">
                              30% Advance Deposit (₹{Math.round(grandTotal * 0.3).toLocaleString('en-IN')})
                            </option>
                            <option value="pay-at-property">Pay on Arrival (Concierge Hold)</option>
                          </select>
                        </div>

                        <div className="field field--full">
                          <label htmlFor="bk-notes">SPECIAL REQUESTS OR OCCASION NOTES</label>
                          <textarea
                            id="bk-notes"
                            rows={3}
                            placeholder="Heater preferences, crib request, anniversary surprise, pickup flight details..."
                            value={specialNotes}
                            onChange={(e) => setSpecialNotes(e.target.value)}
                          />
                        </div>

                        <div className="field--full" style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                          <input
                            id="bk-policy"
                            type="checkbox"
                            required
                            checked={acceptedPolicy}
                            onChange={(e) => setAcceptedPolicy(e.target.checked)}
                            style={{ width: '18px', height: '18px', marginTop: '2px', accentColor: 'var(--gold-bright)' }}
                          />
                          <label
                            htmlFor="bk-policy"
                            style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', textTransform: 'none', letterSpacing: 'normal' }}
                          >
                            I acknowledge check-in from 2:00 PM, check-out by 11:00 AM, and free
                            cancellation up to 7 days prior to arrival.
                          </label>
                        </div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: '1.5rem' }}>
                        <button type="button" className="btn-outline-gold" onClick={() => setStep(3)}>
                          <ArrowLeft size={14} /> ADD-ONS
                        </button>
                        <button type="submit" className="btn-submit-gold" style={{ width: 'auto', marginTop: 0 }}>
                          CONFIRM RESERVATION (₹{grandTotal.toLocaleString('en-IN')})
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>

              {/* STICKY RESERVATION FOLIO */}
              <aside className="folio-sticky" aria-label="Reservation pricing breakdown">
                <p className="room-tier">YOUR STAY FOLIO</p>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', margin: '0 0 1rem' }}>
                  {fullEstateBuyout
                    ? 'Entire Estate Buyout'
                    : `${effectiveRoomCount} × ${selectedRoom.title}`}
                </h3>

                <div className="folio-line">
                  <span>Dates</span>
                  <strong style={{ color: 'var(--text-primary)' }}>
                    {checkIn} → {checkOut} ({nights}N)
                  </strong>
                </div>
                <div className="folio-line">
                  <span>Occupancy</span>
                  <span>
                    {adults} Adults{children > 0 ? `, ${children} Children` : ''}
                  </span>
                </div>
                {!fullEstateBuyout && (
                  <div className="folio-line">
                    <span>Meal Plan</span>
                    <span>
                      {selectedMealPlan.name} ({selectedMealPlan.code})
                    </span>
                  </div>
                )}

                <hr className="folio-divider" />

                <div className="folio-line">
                  <span>
                    Suite Tariff ({nights}N × {effectiveRoomCount})
                  </span>
                  <span>₹{accommodationSubtotal.toLocaleString('en-IN')}</span>
                </div>

                {mealSubtotal > 0 && (
                  <div className="folio-line">
                    <span>Meal Plan Upgrade</span>
                    <span>₹{mealSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                )}

                {addonsSubtotal > 0 && (
                  <div className="folio-line">
                    <span>Curated Experiences ({selectedAddons.length})</span>
                    <span>₹{addonsSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                )}

                {discountAmount > 0 && (
                  <div className="folio-line" style={{ color: '#4ade80' }}>
                    <span>Privilege Code ({appliedPromo})</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="folio-line">
                  <span>Hospitality GST ({Math.round(gstRate * 100)}%)</span>
                  <span>₹{taxesAndFees.toLocaleString('en-IN')}</span>
                </div>

                <hr className="folio-divider" />

                <div className="folio-total">
                  <span>Estimated Total</span>
                  <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>

                {paymentMode === 'advance-30' && (
                  <div className="folio-line" style={{ marginTop: '0.4rem', color: 'var(--gold)' }}>
                    <span>30% Advance Due to Lock</span>
                    <strong>₹{payableNow.toLocaleString('en-IN')}</strong>
                  </div>
                )}

                <div
                  style={{
                    marginTop: '1.15rem',
                    padding: '0.75rem',
                    borderRadius: '4px',
                    background: 'rgba(212, 175, 55, 0.08)',
                    border: '1px solid rgba(212, 175, 55, 0.2)',
                    fontSize: '0.76rem',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    gap: '0.5rem',
                    alignItems: 'center',
                  }}
                >
                  <ShieldCheck size={15} style={{ color: 'var(--gold-bright)', flexShrink: 0 }} />
                  <span>Direct-booking best rate guaranteed · Zero OTA fees</span>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
export default BookingPage;
