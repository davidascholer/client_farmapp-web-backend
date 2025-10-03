import { useForm } from "react-hook-form";
import { farmLocationSchema } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  FormField,
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/ui/components/form/Form";
import { cn } from "@/ui/lib/utils";
import { Label } from "@/ui/components/label/Label";
import { Input } from "@/ui/components/input/Input";
import { Button } from "@/ui/components/button/Button";
import { LocationServerType } from "@/shared/types";
import { AdvancedMarker, APIProvider, Map } from "@vis.gl/react-google-maps";
import React, { useState } from "react";
import { getGeoLocation } from "@/app/api/controller/api";
import useAppToast from "@/app/utils/hooks/useAppToast";
import { useAppDispatch } from "@/state/hooks";
import { verifyUserSession } from "@/app/api/util/util";
import { useNavigate } from "react-router-dom";
import paths from "@/app/router/paths";
import { updateFarmLocation } from "@/app/api/controller/farmApi";
import { updateStateFarmLocation } from "@/state/services/farmSlice";
import AppAlertDialog from "../../AppAlertDialog";

type LocationSubmitType = {
  address: {
    street_address: string;
    city: string;
    state: string;
    zip: string;
  };
  coordinates: LocationServerType["coordinates"];
};

export default function FarmLocationForm({
  className,
  handleParentSubmit,
  preventDefault = false,
}: {
  className?: string;
  handleParentSubmit: (type: LocationServerType) => void;
  preventDefault?: boolean;
}) {
  const [addressConfirmDialogOpen, setAddressConfirmDialogOpen] =
    useState<boolean>(false);
  const [addressText, setAddressText] = useState<string>("");
  const appToast = useAppToast();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [location, setLocation] = React.useState<LocationSubmitType | null>(
    null
  );
  const form = useForm<z.output<typeof farmLocationSchema>>({
    resolver: zodResolver(farmLocationSchema),
    defaultValues: {
      address: {
        street_address: "",
        city: "",
        state: "",
        zip: "",
      },
    },
  });

  const seattle = { lat: 47.6061, lng: -122.3328 };

  const updateLocation = async (newLocation: LocationServerType) => {
    const sessionResponse = await verifyUserSession();
    if (!sessionResponse || "error" in sessionResponse) {
      return navigate(paths.auth.root, { replace: true });
    }

    const authToken = sessionResponse.authToken;

    const addProductResponse = await updateFarmLocation({
      authToken: authToken,
      location: newLocation,
    });

    if (!addProductResponse.ok) {
      appToast("error Error creating product");
      console.error("Error creating product:", addProductResponse.error);
      return;
    }

    appToast("success Location updated successfully");
    dispatch(updateStateFarmLocation(newLocation));
  };

  const handleSubmit = async (
    data: z.output<typeof farmLocationSchema>
  ): Promise<void> => {
    const response = await getGeoLocation({
      street: data.address.street_address,
      city: data.address.city,
      state: data.address.state,
      zip: data.address.zip,
    });
    if (!response.ok) {
      appToast("error " + response.error || "Unable to check location on map");
      return;
    }

    const geolocation: LocationServerType["coordinates"] = (
      response.data as { coordinates: LocationServerType["coordinates"] }
    ).coordinates;

    const formattedAddress = (response.data as { formattedAddress: string })
      .formattedAddress;
    setAddressText(formattedAddress);
    setAddressConfirmDialogOpen(true);

    const farmLocation: LocationSubmitType = {
      address: {
        street_address: data.address.street_address,
        city: data.address.city,
        state: data.address.state,
        zip: data.address.zip,
      },
      coordinates: geolocation,
    };

    setLocation(farmLocation);
  };

  const handleSetLocation = () => {
    if (location) {
      const serverLocation = {
        address: addressText,
        coordinates: location.coordinates,
      };
      if (typeof handleParentSubmit === "function")
        handleParentSubmit(serverLocation);

      if (!preventDefault) {
        updateLocation(serverLocation);
      }
    }
  };

  return (
    <div className={cn("flex flex-col gap-6 w-full mt-8", className)}>
      <AppAlertDialog
        title="Confirm Address"
        open={addressConfirmDialogOpen}
        setOpen={setAddressConfirmDialogOpen}
        content={"Formatted Address found: " + addressText}
        continueAction={() => {} /*do nothing*/}
        continueText={"Use Formatted Address"}
        cancelAction={() =>
          setAddressText((loc) =>
            location
              ? `${location.address.street_address} ${location.address.city}, ${location.address.state} ${location.address.zip}`
              : loc
          )
        }
        cancelText={"Use Address From Form"}
      ></AppAlertDialog>
      <Label className="text-xl font-bold">Farm Description</Label>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="address.street_address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Street Address</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g. 123 Main St"
                    type="text"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address.city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Seattle" {...field} type="text" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address.state"
            render={({ field }) => (
              <FormItem>
                <FormLabel>State</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. WA" {...field} type="text" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address.zip"
            render={({ field }) => (
              <FormItem>
                <FormLabel>5 digt zip code</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. 98123" {...field} type="text" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="w-full flex justify-center">
            <Button type="submit">Check Location On Map</Button>
          </div>
        </form>
      </Form>
      <APIProvider apiKey={import.meta.env.VITE_GOOGLE_KEY}>
        <div className="w-[320px] h-[320px] mx-auto">
          <Map
            mapId={"DEMO_MAP_ID"}
            defaultCenter={seattle}
            defaultZoom={13}
            gestureHandling={"greedy"}
            style={{ background: "black" }}
            center={
              location && location.coordinates ? location.coordinates : seattle
            }
          >
            {location ? (
              <AdvancedMarker position={location.coordinates} />
            ) : null}
          </Map>
        </div>
      </APIProvider>
      <div className="w-full flex justify-center">
        <Button disabled={!location} onClick={handleSetLocation}>
          Set Location
        </Button>
      </div>
    </div>
  );
}
