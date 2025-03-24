import { LuExternalLink, LuMessageSquare, LuCheck, LuX } from "react-icons/lu";
import Card, { CardContent } from "../ui/card";
import Badge from "../ui/badge";
import { Button } from "../ui/button";
import { Restaurant } from "../../types";

interface RestaurantCardProps {
  restaurant: Restaurant;
  onView: (id: string) => void;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({
  restaurant,
  onView,
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge variant="success">Active</Badge>;
      case "inactive":
        return <Badge variant="error">Inactive</Badge>;
      case "pending":
        return <Badge variant="warning">Pending</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  // const formatDate = (dateString: string) => {
  //   const date = new Date(dateString);
  //   return new Intl.DateTimeFormat("en-US", {
  //     year: "numeric",
  //     month: "short",
  //     day: "numeric",
  //   }).format(date);
  // };

  return (
    <Card className="h-full">
      <CardContent className="p-0">
        <div className="relative h-32 bg-gradient-to-r from-[#1E3A8A] via-[#1E40AF] to-[#7E22CE] rounded-t-lg">
          <div className="absolute -bottom-8 left-4">
            {restaurant.logo ? (
              <img
                src={restaurant.logo}
                alt={restaurant.nameOrganization}
                className="w-16 h-16 rounded-md border-2 border-white bg-white object-cover"
              />
            ) : (
              <div className="w-16 h-16 rounded-md border-2 border-white bg-white flex items-center justify-center text-primary font-bold text-xl">
                {restaurant.nameOrganization.charAt(0)}
              </div>
            )}
          </div>
        </div>

        <div className="pt-10 px-4 pb-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-text-dark">
                {restaurant.nameOrganization}
              </h3>
              <p className="text-sm text-text-light">{restaurant.address}</p>
            </div>
            {getStatusBadge(restaurant.status)}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="text-text-light">Created</p>
              <p className="font-medium">
                {new Date(restaurant.createdAt).toLocaleDateString("es-ES", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
            {/* <div>
              <p className="text-text-light">Interactions</p>
              <p className="font-medium">
                {restaurant.totalInteractions.toLocaleString()}
              </p>
            </div> */}
            {/* <div>
              <p className="text-text-light">Resolution Rate</p>
              <p className="font-medium">
                {(restaurant.resolutionRate * 100).toFixed(1)}%
              </p>
            </div> */}
            {/* <div>
              <p className="text-text-light">Channels</p>
              <div className="flex space-x-1 mt-1">
                {Object.entries(restaurant.channels).map(
                  ([channel, isActive]) =>
                    isActive ? (
                      <span
                        key={channel}
                        className="text-green-600"
                        title={`${channel} active`}
                      >
                        <LuCheck size={16} />
                      </span>
                    ) : (
                      <span
                        key={channel}
                        className="text-red-400"
                        title={`${channel} inactive`}
                      >
                        <LuX size={16} />
                      </span>
                    )
                )}
              </div>
            </div> */}
          </div>

          <div className="mt-4 flex justify-between items-center">
            {/* <div className="flex items-center text-sm text-text-light">
              <LuMessageSquare size={16} className="mr-1" />
              <span>{restaurant.totalInteractions} interactions</span>
            </div> */}
            <Button
              variant="outline"
              className="cursor-pointer"
            // size="sm"
            // rightIcon={<LuExternalLink size={14} />}
            // onClick={() => onView(restaurant.id)}
            >
              Ver
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RestaurantCard;
