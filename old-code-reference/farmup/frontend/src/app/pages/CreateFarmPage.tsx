import { useEffect, useState } from "react";
import PageContainer from "@/app/components/PageContainer";
import {
  FarmProfileClientViewType,
  FarmServerCreateType,
  LocationServerType,
} from "@/shared/types";
import FarmNameForm from "../components/farm-form/components/FarmNameForm";
import FarmDescriptionForm from "../components/farm-form/components/FarmDescriptionForm";
import FarmPhoneNumberForm from "../components/farm-form/components/FarmPhoneNumberForm";
import FarmHoursForm from "../components/farm-form/components/FarmHoursForm";
import FarmLocationForm from "../components/farm-form/components/FarmLocationForm";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/ui/components/carousel/Carousel";
import { CircleDot, Dot } from "lucide-react";
import { Button } from "@/ui/components/button/Button";
import { Label } from "@/ui/components/label/Label";
import { verifyUserSession } from "../api/util/util";
import { useNavigate } from "react-router-dom";
import paths from "../router/paths";
import { createFarm } from "../api/controller/farmApi";
import useAppToast from "../utils/hooks/useAppToast";

function Dots({ length, selection }: { length: number; selection: number }) {
  return (
    <div className="flex items-center justify-center gap-2 flex-1">
      {Array.from({ length }).map((_, index) =>
        index === selection ? <CircleDot /> : <Dot />
      )}
    </div>
  );
}

export default function CreateFarmPage() {
  const [api, setApi] = useState<CarouselApi>();
  const [currentCarousel, setCurrentCarousel] = useState(0);
  const [carouselCount, setCarouselCount] = useState(0);
  const appToast = useAppToast();
  const navigate = useNavigate();
  const [farmName, setFarmName] = useState<string>("");
  const [farmPhoneNumber, setFarmPhoneNumber] = useState<string>("");
  const [farmDescription, setFarmDescription] = useState<string>("");
  const [farmLocation, setFarmLocation] = useState<LocationServerType>({
    coordinates: {
      lat: 0,
      lng: 0,
    },
    address: "",
  });
  const [farmHours, setFarmHours] = useState<
    FarmProfileClientViewType["hours"]
  >({
    monday: { open: "", close: "" },
    tuesday: { open: "", close: "" },
    wednesday: { open: "", close: "" },
    thursday: { open: "", close: "" },
    friday: { open: "", close: "" },
    saturday: { open: "", close: "" },
    sunday: { open: "", close: "" },
  });

  useEffect(() => {
    if (!api) {
      return;
    }

    setCarouselCount(api.scrollSnapList().length);
    setCurrentCarousel(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrentCarousel(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  // Fetch auth tokens and update user state
  const handleSubmitForm = async () => {
    // const handleSubmitForm = async () => {
    try {
      const sessionResponse = await verifyUserSession();
      if (!sessionResponse || "error" in sessionResponse) {
        return navigate("/" + paths.auth.root, { replace: true });
      }

      const authToken = sessionResponse.authToken;

      const farmToCreate: FarmServerCreateType = {
        name: farmName,
        farm_type: -1,
        location: farmLocation,
        products: [],
        hours: farmHours,
        payment_methods: [],
        payment_code: "",
        phone: farmPhoneNumber,
        description: farmDescription,
      };

      const createFarmResponse = await createFarm({
        authToken: authToken,
        newFarm: farmToCreate,
      });

      if (!createFarmResponse.ok) {
        appToast("error " + "Unable to create farm");
        return "state not updated";
      }
      appToast("success Farm created successfully");
      return navigate(`/${paths.farmer.root}/${paths.farmer.editFarm}`, {
        replace: true,
      });
    } catch (error) {
      console.error("Failed to sign in", error);
      return "state not updated";
    }
  };

  const handleNameSubmit = (name: string) => {
    setFarmName(name);
    api?.scrollNext();
  };

  const handleDescriptionSubmit = (description: string) => {
    setFarmDescription(description);
    api?.scrollNext();
  };

  const handlePhoneNumberSubmit = (phone: string) => {
    // Format phone to match the a phone number format
    setFarmPhoneNumber(
      phone.replace(/[^0-9]/g, "").replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3")
    );
    api?.scrollNext();
  };

  const handleFarmsHoursSubmit = (
    hours: FarmProfileClientViewType["hours"]
  ) => {
    setFarmHours(hours);
    api?.scrollNext();
  };

  const handleFarmLocationSubmit = (location: LocationServerType) => {
    setFarmLocation(location);
    api?.scrollNext();
  };

  return (
    <PageContainer className="mx-auto max-w-[800px]">
      <h1 className="text-xl font-bold">Create Your Farm!</h1>

      <Carousel className="w-full" setApi={setApi}>
        <CarouselContent>
          <CarouselItem>
            <div className="p-1 w-full text-center ">
              <h1 className="text-center">
                Welcome to DillFresh! Let's create your farm.
              </h1>
              <Button
                className="mt-4"
                onClick={() => {
                  api?.scrollNext();
                }}
              >
                Let's Go!
              </Button>
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="p-1">
              <h1>First, let's create the name of your farm.</h1>
              <FarmNameForm
                handleParentSubmit={handleNameSubmit}
                preventDefault
              />
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="p-1">
              <h1>Now let's tell them how to find your shop.</h1>
              <FarmLocationForm
                handleParentSubmit={handleFarmLocationSubmit}
                preventDefault
              />
              <div className="flex mt-2 flex-col gap-1 justify-center items-center">
                <Button
                  className="mt-4 whitespace-normal"
                  variant="link"
                  type="button"
                  onClick={() => {
                    api?.scrollPrev();
                  }}
                >
                  back
                </Button>
              </div>
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="p-1">
              <h1>Great! Let's tell your customer when your shop is open.</h1>
              <FarmHoursForm
                handleParentSubmit={handleFarmsHoursSubmit}
                preventDefault
              />
              <div className="flex mt-2 flex-col gap-1 justify-center items-center">
                <Button
                  className="mt-4 whitespace-normal"
                  variant="link"
                  type="button"
                  onClick={() => {
                    api?.scrollPrev();
                  }}
                >
                  back
                </Button>
              </div>
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="p-1">
              <h1>
                Would you like set a phone number so customers can reach you?
                This is entirely optional. You can do this later.
              </h1>
              <FarmPhoneNumberForm
                handleParentSubmit={handlePhoneNumberSubmit}
                preventDefault
              />
              <div className="flex mt-2 flex-col gap-1 justify-center items-center">
                <Button
                  className="mt-4 whitespace-normal"
                  variant="link"
                  type="button"
                  onClick={() => {
                    api?.scrollPrev();
                  }}
                >
                  back
                </Button>
              </div>
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="p-1">
              <h1>
                How about a description of your farm? You can also do this later
                if you'd like to.
              </h1>
              <FarmDescriptionForm
                handleParentSubmit={handleDescriptionSubmit}
                preventDefault
              />
              <div className="flex mt-2 flex-col gap-1 justify-center items-center">
                <Button
                  className="mt-4 whitespace-normal"
                  variant="link"
                  type="button"
                  onClick={() => {
                    api?.scrollPrev();
                  }}
                >
                  back
                </Button>
              </div>
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="p-1 max-w-[600px] text-center m-auto">
              <h1 className="text-center mb-8">
                Wonderful! Let's review your farm!
              </h1>
              <div className="flex flex-col gap-8">
                <div className="flex justify-between items-center">
                  <Label className="text-lg">{farmName}</Label>
                  <Button
                    className="mt-4 whitespace-normal"
                    variant="link"
                    type="button"
                    onClick={() => {
                      api?.scrollTo(1);
                    }}
                  >
                    Edit Farm Name
                  </Button>
                </div>
                <div>
                  <Label className="flex mb-2 text-lg">Location:</Label>
                  <div className="flex justify-between items-center">
                    <Label className="text-sm">{farmLocation.address}</Label>

                    <Button
                      className="mt-4 whitespace-normal"
                      variant="link"
                      type="button"
                      onClick={() => {
                        api?.scrollTo(2);
                      }}
                    >
                      Edit Location
                    </Button>
                  </div>
                </div>

                {/* <div className="flex justify-between items-center">
                  <span>
                    <Label className="text-lg mr-2">Farm Type:</Label>
                    <Label>{farmType === 1 ? "Stand" : "Store"}</Label>
                  </span>
                  <Button
                    className="mt-4 whitespace-normal"
                    variant="link"
                    type="button"
                    onClick={() => {
                      api?.scrollTo(2);
                    }}
                  >
                    Edit Farm Type
                  </Button>
                </div> */}
                <div>
                  <Label className="flex mb-2 text-lg">Hours:</Label>
                  <div className="flex justify-between items-center">
                    <div className="flex flex-col gap-1 justify-start items-start">
                      {Object.entries(farmHours).map(([day, hours]) => (
                        <div key={day}>
                          {day.charAt(0).toUpperCase() + day.slice(1)}:{" "}
                          {hours.open}{" "}
                          {hours.open !== "24 hours" && hours.open !== "closed"
                            ? "- " + hours.close
                            : ""}
                        </div>
                      ))}
                    </div>
                    <Button
                      className="mt-4 whitespace-normal"
                      variant="link"
                      type="button"
                      onClick={() => {
                        api?.scrollTo(3);
                      }}
                    >
                      Edit Hours
                    </Button>
                  </div>
                </div>
                {/* <div>
                  <Label className="flex mb-2 text-lg">Products:</Label>
                  <div className="flex justify-between text-start">
                    <Label className="text-sm">
                      {farmProducts.length > 0
                        ? farmProducts.map((product) => (
                            <div key={product.product_name}>
                              {product.product_name} {product.price_per_unit}/
                              {product.unit} {product.quantity_in_stock} in
                              stock.
                            </div>
                          ))
                        : "No products."}
                    </Label>
                    <Button
                      className="mt-4 whitespace-normal"
                      variant="link"
                      type="button"
                      onClick={() => {
                        api?.scrollTo(5);
                      }}
                    >
                      Edit Products
                    </Button>
                  </div>
                </div> */}
                {/* <div>
                  <Label className="flex mb-2 text-lg">Payment Methods:</Label>
                  <div className="flex justify-between items-center">
                    <Label className="text-sm">
                      {farmPaymentMethods.join(", ")}
                    </Label>
                    <Button
                      className="mt-4 whitespace-normal"
                      variant="link"
                      type="button"
                      onClick={() => {
                        api?.scrollTo(6);
                      }}
                    >
                      Edit Payment Methods
                    </Button>
                  </div>
                </div> */}
                <div>
                  <Label className="flex mb-2 text-lg">Phone Number:</Label>
                  <div className="flex justify-between items-center">
                    <Label className="text-sm">
                      {farmPhoneNumber && farmPhoneNumber !== ""
                        ? farmPhoneNumber
                        : "No phone number."}
                    </Label>
                    <Button
                      className="mt-4 whitespace-normal"
                      variant="link"
                      type="button"
                      onClick={() => {
                        api?.scrollTo(4);
                      }}
                    >
                      Edit Phone Number
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="flex text-lg">Description:</Label>

                  <div className="flex justify-between items-center">
                    <Label className="text-sm">
                      {farmDescription && farmDescription !== ""
                        ? farmDescription
                        : "No farm description."}
                    </Label>
                    <Button
                      className="mt-4 whitespace-normal"
                      variant="link"
                      type="button"
                      onClick={() => {
                        api?.scrollTo(5);
                      }}
                    >
                      Edit Farm Description
                    </Button>
                  </div>
                </div>

                <div className="flex mt-2 flex-col gap-1 justify-center items-center">
                  <Button
                    className="mt-4 w-1/3"
                    disabled={
                      !farmName ||
                      farmName === "" ||
                      !farmLocation ||
                      farmLocation.address === "" ||
                      farmLocation.coordinates.lat === 0 ||
                      farmLocation.coordinates.lng === 0 ||
                      !farmHours ||
                      farmHours.monday.open === "" ||
                      farmHours.tuesday.open === "" ||
                      farmHours.wednesday.open === "" ||
                      farmHours.thursday.open === "" ||
                      farmHours.friday.open === "" ||
                      farmHours.saturday.open === "" ||
                      farmHours.sunday.open === "" ||
                      farmHours.monday.close === "" ||
                      farmHours.tuesday.close === "" ||
                      farmHours.wednesday.close === "" ||
                      farmHours.thursday.close === "" ||
                      farmHours.friday.close === "" ||
                      farmHours.saturday.close === "" ||
                      farmHours.sunday.close === ""
                    }
                    onClick={handleSubmitForm}
                  >
                    Finish Creating Your Farm
                  </Button>
                  <Button
                    className="mt-4 whitespace-normal"
                    variant="link"
                    type="button"
                    onClick={() => {
                      api?.scrollPrev();
                    }}
                  >
                    back
                  </Button>
                </div>
              </div>
            </div>
          </CarouselItem>
        </CarouselContent>
        {/* <div className="flex items-center justify-between w-full bg-blue-200">
          {currentCarousel !== 1 ? <CarouselPrevious /> : null}
          {currentCarousel !== carouselCount ? <CarouselNext /> : null}
        </div> */}
        {currentCarousel === 1 ? null : (
          <Dots length={carouselCount - 1} selection={currentCarousel - 2} />
        )}
      </Carousel>
    </PageContainer>
  );
}
