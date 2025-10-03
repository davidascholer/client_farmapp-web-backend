"use client";
import { Label } from "@/ui/components/label/Label";
import { Button } from "@/ui/components/button/Button";
import { Separator } from "@/ui/components/separator/Separator";
import { useAppDispatch, useAppSelector } from "@/state/hooks";
import { useEffect, useState } from "react";
import { getUsersFarm } from "../../api/controller/farmApi";
import { verifyUserSession } from "../../api/util/util";
import { setFarm } from "@/state/services/farmSlice";
import { FarmProfileTypeFarmView } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/ui/components/dialog/Dialog";
import FarmNameForm from "../../components/farm-form/components/FarmNameForm";
import FarmTypeForm from "../../components/farm-form/components/FarmTypeForm";
import FarmLocationForm from "../../components/farm-form/components/FarmLocationForm";
import FarmHoursForm from "../../components/farm-form/components/FarmHoursForm";
import FarmPaymentMethodsForm from "../../components/farm-form/components/FarmPaymentMethodsForm";
import FarmPhoneNumberForm from "../../components/farm-form/components/FarmPhoneNumberForm";
import FarmDescriptionForm from "../../components/farm-form/components/FarmDescriptionForm";
import FarmPaymentCodeForm from "../../components/farm-form/components/FarmPaymentCodeForm";
import { useRouter } from "next/navigation";
import paths from "@/lib/paths";
import PageContainer from "@/components/PageContainer";

function EditDialog({
  btnText,
  children,
  dialogOpen,
  setDialogOpen,
}: {
  btnText: string;
  children: React.ReactNode;
  dialogOpen: boolean;
  setDialogOpen: (open: boolean) => void;
}) {
  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTitle className="text-lg" />
      <DialogTrigger asChild>
        <Button className="whitespace-normal" variant="link" type="button">
          {btnText}
        </Button>
      </DialogTrigger>
      <DialogContent>{children}</DialogContent>
    </Dialog>
  );
}
export default function EditFarmPage() {

  const farm: FarmProfileTypeFarmView = useAppSelector((state: { farm: FarmProfileTypeFarmView }) => state.farm);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [nameDialogOpen, setNameDialogOpen] = useState(false);
  const [typeDialogOpen, setTypeDialogOpen] = useState(false);
  const [locationDialogOpen, setLocationDialogOpen] = useState(false);
  const [hoursDialogOpen, setHoursDialogOpen] = useState(false);
  const [paymentMethodsDialogOpen, setPaymentMethodsDialogOpen] =
    useState(false);
  const [phoneDialogOpen, setPhoneDialogOpen] = useState(false);
  const [descriptionDialogOpen, setDescriptionDialogOpen] = useState(false);
  const [paymentCodeDialogOpen, setPaymentCodeDialogOpen] = useState(false);

  useEffect(() => {
    // If there is no farm, try to fetch and populate the user farm data
    if (farm.id !== -1) return;

    const fetchUserFarm = async () => {
      try {
        const sessionResponse = await verifyUserSession();
        if (!sessionResponse || "error" in sessionResponse) {
          return router.replace("/" + paths.auth.root);
        }

        const authToken = sessionResponse.authToken;
        const userFarmResponse = await getUsersFarm({ authToken });

        if (!userFarmResponse.ok || !userFarmResponse.data) {
          return router.replace("/" + paths.account);
        }

        dispatch(setFarm(userFarmResponse.data));
      } catch (error) {
        console.error("Error fetching farm data:", error);
      }
    };

    fetchUserFarm();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <PageContainer className="h-full">
      <div className="p-4 w-full max-w-[600px] text-center m-auto mb-[50px]">
        <h1 className="text-center mb-8 text-xl">Farm Settings</h1>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between items-center">
            <Label className="text-lg">{farm.name}</Label>
            <EditDialog
              btnText="Edit Farm Name"
              dialogOpen={nameDialogOpen}
              setDialogOpen={setNameDialogOpen}
            >
              <FarmNameForm
                handleParentSubmit={() => setNameDialogOpen(false)}
              />
            </EditDialog>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between items-center">
            <Label className="text-lg mr-2">
              {farm.farm_type === 0
                ? "Status: Inactive"
                : farm.farm_type === 1
                ? "Farm Type: Store"
                : farm.farm_type === 2
                ? "Farm Type: Stand"
                : ""}
            </Label>

            <EditDialog
              btnText={
                farm.farm_type === -1 ? "Activate Farm" : "Edit Farm Type"
              }
              dialogOpen={typeDialogOpen}
              setDialogOpen={setTypeDialogOpen}
            >
              <FarmTypeForm
                handleParentSubmit={() => setTypeDialogOpen(false)}
              />
            </EditDialog>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between items-center">
            <div>
              <Label className="flex mb-2 text-lg">Location:</Label>
              <Label className="text-sm">{farm.location.address}</Label>
            </div>
            <EditDialog
              btnText="Edit location"
              dialogOpen={locationDialogOpen}
              setDialogOpen={setLocationDialogOpen}
            >
              <FarmLocationForm
                handleParentSubmit={() => setLocationDialogOpen(false)}
              />
            </EditDialog>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between items-center">
            <div>
              <Label className="flex mb-2 text-lg">Hours:</Label>
              <div className="flex flex-col gap-1 justify-start items-start">
                {Object.entries(farm.hours).map(([day, hours]) => (
                  <div key={day}>
                    {day.charAt(0).toUpperCase() + day.slice(1)}: {hours.open}{" "}
                    {hours.open !== "24 hours" && hours.open !== "closed"
                      ? "- " + hours.close
                      : ""}
                  </div>
                ))}
              </div>
            </div>
            <EditDialog
              btnText="Edit hours"
              dialogOpen={hoursDialogOpen}
              setDialogOpen={setHoursDialogOpen}
            >
              <FarmHoursForm
                handleParentSubmit={() => {
                  setHoursDialogOpen(false);
                }}
              />
            </EditDialog>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between text-start">
            <Label className="flex text-lg">
              Products: {farm.products.length}
            </Label>
            <Button
              className="whitespace-normal"
              variant="link"
              type="button"
              onClick={() =>
                router.push(
                  `/${paths.farmer.root}/${paths.farmer.farmProducts}`
                )
              }
            >
              View On Products Page
            </Button>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between items-center">
            <div className="text-start">
              <Label className="flex mb-2 text-lg">Payment Methods:</Label>
              <Label className="text-sm">
                {farm.payment_methods && farm.payment_methods.length > 0
                  ? farm.payment_methods.join(", ")
                  : "No payment methods."}
              </Label>
            </div>
            <EditDialog
              btnText="Edit Payment Methods"
              dialogOpen={paymentMethodsDialogOpen}
              setDialogOpen={setPaymentMethodsDialogOpen}
            >
              <FarmPaymentMethodsForm
                handleParentSubmit={() => {
                  setPaymentMethodsDialogOpen(false);
                }}
              />
            </EditDialog>
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between items-center">
            <div className="text-start">
              <Label className="flex mb-2 text-lg">Phone Number:</Label>
              <Label className="text-sm">
                {farm.phone && farm.phone !== ""
                  ? farm.phone
                  : "No phone number."}
              </Label>
            </div>
            <EditDialog
              btnText="Edit phone number"
              dialogOpen={phoneDialogOpen}
              setDialogOpen={setPhoneDialogOpen}
            >
              <FarmPhoneNumberForm
                handleParentSubmit={() => {
                  setPhoneDialogOpen(false);
                }}
              />
            </EditDialog>{" "}
          </div>
          <Separator className="my-2" />
          <div className="flex justify-between items-center">
            <div>
              <Label className="flex text-lg">Description:</Label>

              <Label className="text-sm">
                {farm.description && farm.description !== ""
                  ? farm.description
                  : "No farm description."}
              </Label>
            </div>
            <EditDialog
              btnText="Edit farm description"
              dialogOpen={descriptionDialogOpen}
              setDialogOpen={setDescriptionDialogOpen}
            >
              <FarmDescriptionForm
                handleParentSubmit={() => {
                  setDescriptionDialogOpen(false);
                }}
              />
            </EditDialog>
          </div>

          <Separator className="my-2" />
          <div className="flex justify-between items-center">
            <div className="text-start">
              <Label className="flex mb-2 text-lg">Payment Code:</Label>
              <Label className="text-sm">
                {farm.payment_code && farm.payment_code !== ""
                  ? farm.payment_code
                  : "No farm code."}
              </Label>
            </div>
            <EditDialog
              btnText="Edit payment code"
              dialogOpen={paymentCodeDialogOpen}
              setDialogOpen={setPaymentCodeDialogOpen}
            >
              <FarmPaymentCodeForm
                handleParentSubmit={() => {
                  setPaymentCodeDialogOpen(false);
                }}
              />
            </EditDialog>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
