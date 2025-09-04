import { Treatment } from "../data/treatments";

interface PackageCardProps {
  treatment: Treatment;
  onPackageSelect: (treatmentId: string, packageCount: number) => void;
  onShowTerms: (treatmentId: string) => void;
}

const PackageCard = ({ treatment, onPackageSelect, onShowTerms }: PackageCardProps) => {
  const getCategoryDisplayName = (category: string) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  return (
    <div className="package-card bg-card rounded-lg overflow-hidden border border-border" data-category={treatment.category}>
      <img
        src={treatment.image}
        alt={`${treatment.name} treatment`}
        className="w-full h-48 object-cover"
        data-testid={`img-treatment-${treatment.id}`}
      />
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-foreground" data-testid={`text-treatment-name-${treatment.id}`}>
            {treatment.name}
          </h3>
          <span 
            className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium"
            data-testid={`badge-category-${treatment.id}`}
          >
            {getCategoryDisplayName(treatment.category)}
          </span>
        </div>
        
        <div className="space-y-3">
          {treatment.packages.map((pkg, index) => (
            <div
              key={index}
              className="package-option bg-muted rounded-lg p-4 cursor-pointer hover:bg-accent transition-colors"
              onClick={() => onPackageSelect(treatment.id, pkg.count)}
              data-testid={`button-package-${treatment.id}-${pkg.count}`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium text-foreground">{pkg.label}</div>
                  <div className="text-sm text-secondary font-semibold">{pkg.discount}</div>
                </div>
                <i className="fas fa-chevron-right text-muted-foreground"></i>
              </div>
            </div>
          ))}
        </div>
        
        <button
          className="w-full mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => onShowTerms(treatment.id)}
          data-testid={`button-terms-${treatment.id}`}
        >
          <i className="fas fa-info-circle mr-1"></i> Terms & Conditions
        </button>
      </div>
    </div>
  );
};

export default PackageCard;
