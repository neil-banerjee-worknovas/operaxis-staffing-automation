export default function EVerifyBadge() {
  return (
    <div 
      className="fixed bottom-4 right-4 z-50"
      data-testid="e-verify-badge"
    >
      <img 
        src="/e-verify-logo.png" 
        alt="E-Verify - Employment Eligibility Verification"
        className="h-12 w-auto"
      />
    </div>
  );
}