import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ReviewsSection = () => {
  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      comment:
        "Amazing wholesale prices! I saved so much on bulk orders for my business.",
      avatar: "https://i.pravatar.cc/100?img=1", // dynamic avatar
    },
    {
      id: 2,
      name: "Mike Chen",
      rating: 5,
      comment: "Fast shipping and excellent quality products. Highly recommend!",
      avatar: "https://i.pravatar.cc/100?img=2",
    },
    {
      id: 3,
      name: "Emily Davis",
      rating: 4,
      comment:
        "Great customer service and smooth checkout process. Will order again.",
      avatar: "https://i.pravatar.cc/100?img=3",
    },
  //   {
  //     id: 4,
  //     name: "Alex Rodriguez",
  //     rating: 5,
  //     comment: "Best wholesale platform I've used. Lowest prices guaranteed!",
  //     avatar: "https://i.pravatar.cc/100?img=4",
  //   },
  //   {
  //     id: 5,
  //     name: "Lisa Wang",
  //     rating: 5,
  //     comment:
  //       "Secure payment and reliable delivery. Perfect for small businesses.",
  //     avatar: "https://i.pravatar.cc/100?img=5",
  //   },
  //   {
  //     id: 6,
  //     name: "David Brown",
  //     rating: 4,
  //     comment:
  //       "Wide selection of products and competitive wholesale pricing.",
  //     avatar: "https://i.pravatar.cc/100?img=6",
  //   },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Title Section */}
        <div className="text-center mb-12">
         <h2 className="text-3xl md:text-4xl font-normal mb-4 text-black font-poppins inline-block border-b-2 border-black">
  Our Reviews
</h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-2">
            See what our customers say about their wholesale shopping experience
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <Card
              key={review.id}
              className="group hover:shadow-card hover:scale-105 transition-all duration-300 border-border"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-card-foreground font-poppins">
                      {review.name}
                    </h4>
                    <div className="flex items-center mt-1">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground italic">"{review.comment}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
