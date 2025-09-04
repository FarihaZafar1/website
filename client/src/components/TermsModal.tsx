interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  treatmentName?: string;
}

const TermsModal = ({ isOpen, onClose, treatmentName }: TermsModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="modal fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" data-testid="modal-terms">
      <div className="bg-card rounded-lg max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-foreground" data-testid="heading-terms">
            Terms & Conditions
          </h3>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
            data-testid="button-close-terms"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p data-testid="text-term-validity">• This package is valid for a duration of 8 months from the purchase date</p>
          <p data-testid="text-term-transfer">• This package is non-transferrable & non-refundable</p>
        </div>
        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            data-testid="button-understand-terms"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;
