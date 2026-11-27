# SSBA design contract

Surface: a public badminton academy website for Pune players and parents.
Job: understand programmes, choose a centre, and arrange a trial.
Primary action: request a free trial; staff confirm availability, no instant reservation.
Direction: editorial sports club. Warm cream, deep forest green, court yellow, condensed athletic headings and readable body text. Asymmetric photography and court-line details.
Reference: niteshbadmintonacademy.com inspected on 27 Nov 2026. Borrow programme progression, centre detail and clear trial placement; original SSBA content, imagery and visual identity.
Hierarchy: hero, programme pathway, coaching approach, centres, academy moments, fees/FAQ, trial CTA. Careers/partnership in footer.
Target viewports: 390x844, 768x1024, 1440x900. Also verify 320/640 widths.
Content: use the six published SSBA venues and published fee guide. Do not invent results, coaching qualifications, fee periods, live vacancies or upcoming camps. Fee-period and schedule confirmation belongs in public copy where it affects the decision, and launch notes.
States: trial form idle, validation errors, submitting, saved (notification delivered or WhatsApp handoff), service failure/retry. Centre filter empty state. Gallery native dialog with keyboard focus/escape. Pending data is explicitly marked. Staff administration is out of scope; enquiries accessible only through local export command.
Verification: production build, type checks, server-validation and persistence tests; browser tests for navigation, forms, gallery, filters, screenshots at all target viewports, axe checks and evidence record.
