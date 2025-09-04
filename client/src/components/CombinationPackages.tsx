import { combinationPackages } from "../data/treatments";

interface CombinationPackagesProps {
  onComboSelect: (comboName: string) => void;
}

const CombinationPackages = ({ onComboSelect }: CombinationPackagesProps) => {
  return (
    <section className="mb-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="heading-combination-packages">
          Combination Packages
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Boost your results and save with our curated treatment combos at The Nova Clinic. Designed to work in synergy,
          these packages offer enhanced benefits at better value.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {combinationPackages.map((combo) => (
          <div key={combo.id} className="bg-card rounded-lg border border-border overflow-hidden">
            <div className="p-6 border-b border-border">
              <img
                src={combo.image}
                alt={combo.name}
                className="w-16 h-16 rounded-lg object-cover float-left mr-4 mb-2"
                data-testid={`img-combo-${combo.id}`}
              />
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`text-combo-name-${combo.id}`}>
                  {combo.name}
                </h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {combo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-accent text-accent-foreground px-2 py-1 rounded text-xs"
                      data-testid={`tag-${combo.id}-${tag.toLowerCase()}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {combo.combinations.map((combination, index) => {
                  const [main, addition] = combination.split(' + ');
                  return (
                    <button
                      key={index}
                      className="text-left p-3 rounded-lg border border-border hover:bg-accent transition-colors"
                      onClick={() => onComboSelect(combination)}
                      data-testid={`button-combo-${combo.id}-${index}`}
                    >
                      <div className="text-sm text-foreground">
                        {main} + <strong>{addition}</strong>
                      </div>
                      <div className="text-xs text-secondary mt-1">Select Combo</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CombinationPackages;
