import { Users, Shield, DollarSign, CheckCircle } from "lucide-react";

const FeatureHighlights = () => {
  const features = [
    { icon: Users, title: "Happy Customers", description: "Over 10,000 satisfied customers worldwide" },
    { icon: Shield, title: "Secure Payment", description: "100% secure payment processing guaranteed" },
    { icon: DollarSign, title: "Lowest Price", description: "Best wholesale prices guaranteed or money back" },
    { icon: CheckCircle, title: "Smooth Checkout", description: "Easy and fast checkout process in 3 steps" },
  ];

  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {features.map((feature, index) => (
            <div key={index} className="group">
              {/* Only icon with black outer border */}
              <div className="mb-4 flex justify-center">
                <feature.icon
                  className="h-12 w-12 text-red-600 border-2 border-black rounded-full p-2"
                />
              </div>

              <h3 className="text-xl font-semibold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureHighlights;
