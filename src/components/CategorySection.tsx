import { Package, ShoppingBag, Gift, Tags } from "lucide-react";

const CategorySection = () => {
  const categories = [
    { title: "Under ₹9", icon: Package, description: "Everyday essentials" },
    { title: "Under ₹29", icon: ShoppingBag, description: "Budget shopping" },
    { title: "Under ₹49", icon: Gift, description: "Perfect small gifts" },
    { title: "Under ₹149", icon: Tags, description: "Special discounts" },
  ];

  return (
    <section className="py-12 bg-background font-poppins">
      <div className="container mx-auto px-4">
        {/* Section Heading with underline */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-medium text-foreground relative inline-block">
            Explore Our Range
            <span className="block w-24 h-[2px] bg-black mx-auto mt-2"></span>
          </h2>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center group cursor-pointer"
            >
              {/* Icon with outer black border + inner red icon */}
              <div className="w-20 h-20 flex items-center justify-center rounded-full border-2 border-black mb-4">
                <category.icon className="h-10 w-10 text-red-600" />
              </div>

              {/* Info */}
              <h3 className="text-lg font-medium text-foreground mb-1">
                {category.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
