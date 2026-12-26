import Navbar from '../components/Layout/Navbar';

const PrivacyPolicy = () => {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-main)' }}>
      <Navbar />
      <div className="section-container" style={{ paddingTop: '140px', paddingBottom: '80px', maxWidth: '820px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.4rem', marginBottom: '20px' }}>
          Privacy Policy
        </h1>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '16px' }}>
          Sun Bright Properties respects your privacy. Any contact details you share through our site-visit request or WhatsApp enquiry forms (such as your name, phone number, email address, or preferred visit date) are used solely to respond to your property enquiry and coordinate site visits.
        </p>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '16px' }}>
          We do not sell or rent your personal information to third parties. Enquiries initiated via WhatsApp are subject to WhatsApp&apos;s privacy policy.
        </p>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
          For questions about your data or to request removal of your contact details, please reach us at{' '}
          <a href="tel:+917799250555" style={{ color: 'var(--primary)' }}>+91 7799250555</a>.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
